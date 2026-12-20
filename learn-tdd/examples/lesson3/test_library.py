# /// script
# requires-python = ">=3.12"
# dependencies = [
#     "pytest>=9.2.0",
# ]
# ///

from datetime import date
from decimal import Decimal

from library import InMemoryLoans, Loan, late_fee, return_book


# Inner seam: late_fee is pure, so no stand-ins at all.
def test_adult_five_days_late_pays_for_two_days():
    assert late_fee(5, "adult") == Decimal("1.00")


# Outer seam: return_book. It needs three stand-ins (loans, email, today).
# TODO (lesson 3, step 2): write a FakeEmail class here.

# TODO (lesson 3, step 3): write the test below, then run it.
# def test_returning_a_book_five_days_late_charges_and_emails_the_fee():
#     ...
