# /// script
# requires-python = ">=3.12"
# dependencies = [
#     "pytest>=9.2.0",
# ]
# ///


from cart import Cart

def test_empty_cart_totals_zero():
    assert Cart().total() == 0


def test_two_items_add_up():
    cart = Cart()                 # arrange: set the scene
    cart.add("book", price=20)
    cart.add("pen", price=3)

    total = cart.total()          # act: do the one thing

    assert total == 23            # assert: check the outcome

def test_a_new_cart_starts_empty_even_after_another_was_used():
    Cart().add("book", price=20)
    assert Cart().total() == 0