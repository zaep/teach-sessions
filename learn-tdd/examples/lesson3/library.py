# /// script
# requires-python = ">=3.12"
# dependencies = []
# ///
"""Lesson 3 exercise: the library return flow from lesson 2, rewritten so its
system-boundary dependencies (loans storage, email, today's date) are passed in."""

from dataclasses import dataclass
from datetime import date
from decimal import Decimal

DAILY_RATE = Decimal("0.50")
GRACE_DAYS = 3
CAP = Decimal("20.00")


def late_fee(days_late: int, member_type: str) -> Decimal:
    """3-day grace period, 0.50 per day after that, students half price, capped at 20.00."""
    chargeable = max(0, days_late - GRACE_DAYS)
    fee = chargeable * DAILY_RATE
    if member_type == "student":
        fee = fee / 2
    return min(fee, CAP)


@dataclass
class Loan:
    id: int
    member_email: str
    member_type: str
    due: date
    returned: bool = False
    fee: Decimal = Decimal("0.00")


@dataclass
class Return:
    loan_id: int
    fee: Decimal


class InMemoryLoans:
    """A fake loans repository: really works, but keeps everything in a dict
    instead of Postgres. Same interface as the production repository."""

    def __init__(self, loans: list[Loan]):
        self._loans = {loan.id: loan for loan in loans}

    def get(self, loan_id: int) -> Loan:
        return self._loans[loan_id]

    def mark_returned(self, loan_id: int, fee: Decimal) -> None:
        loan = self._loans[loan_id]
        loan.returned = True
        loan.fee = fee


def return_book(loan_id: int, loans, email, today: date) -> Return:
    """Production calls this as: return_book(id, PostgresLoans(db), SendGridEmail(key), date.today())"""
    loan = loans.get(loan_id)
    days_late = (today - loan.due).days
    fee = late_fee(days_late, loan.member_type)
    loans.mark_returned(loan_id, fee)
    email.send_receipt(loan.member_email, fee)
    return Return(loan_id, fee)
