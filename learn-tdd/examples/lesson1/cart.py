# /// script
# requires-python = ">=3.12"
# dependencies = []
# ///

from item import Item

class Cart:

    def __init__(self):
        self.items = []

    def total(self):
        return sum(item.price for item in self.items)

    def add(self, name, price):
        self.items.append(Item(name, price))