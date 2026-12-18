# Future improvement

The current implementation does not check equipment availability when creating a booking. Although the equipment table now contains a status field (available or unavailable), this status is not currently connected to the booking process. The original MySQL project did not include an equipment status field.

A possible improvement would be to add an available_quantity column to the equipment table to keep track of the number of available items.

The availability logic could be handled in BookingService, while BookingRepository would be responsible for the database operations within the SQL transaction.

The booking process could then:
- Retrieve and lock the equipment row using SELECT ... FOR UPDATE.

- Check whether the available quantity is sufficient for the requested booking quantity.

- Decrease available_quantity by the booked quantity.

- Update the equipment status to unavailable when the available quantity reaches zero.

- Commit the transaction if the booking succeeds.

- Roll back the transaction and return an appropriate error response if there are insufficient items.

The system would also need to restore the available quantity when a booking is cancelled or the equipment is returned.

For a more complete solution, availability should also take booking dates into account, so that equipment reserved for a future period is not unnecessarily marked as unavailable for other periods.

This would prevent overbooking and ensure that equipment availability is handled consistently in the database.