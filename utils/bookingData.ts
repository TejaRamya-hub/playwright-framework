import { APIRequestContext } from '@playwright/test';

export function newBooking() {
  return {
    firstname: 'Dummy',
    lastname: 'Tester',
    totalprice: 250,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
    additionalneeds: 'Breakfast',
  };
}

export async function createBooking(request: APIRequestContext) {
  const payload = newBooking();
  const response = await request.post('/booking', { data: payload });
  const body = await response.json();
  return { id: body.bookingid as number, payload };
}