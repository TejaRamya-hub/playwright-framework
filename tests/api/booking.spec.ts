import { test, expect } from '@playwright/test';
import { newBooking, createBooking } from '../../utils/bookingData';
import { getToken } from '../../utils/api.auth';

test.describe('Booking API', () => {
    test('GET /booking returns a list of bookings', async ({ request }) => {
        const response = await request.get('/booking');

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
    });
})

test('POST/booking creates a new booking', async ({ request }) => {

    const Payload = newBooking();
    const response = await request.post('/booking', { data: Payload });
    await expect(response.status()).toBe(200);
    if (!response.ok()) {
  throw new Error(`createBooking failed: ${response.status()} ${await response.text()}`);
}
    const body = await response.json();
    expect(body.bookingid).toBeDefined();
    expect(body.booking.firstname).toBe(Payload.firstname);

})

test('Get booking ID and return correct booking details', async ({ request }) => {

    const { id, payload } = await createBooking(request);
    const response = await request.get(`/booking/${id}`);
    await expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.firstname).toBe(payload.firstname);
    expect(body.lastname).toBe(payload.lastname);

})

test('PUT /booking/:id updates a booking', async ({ request }) => {
    const token = await getToken(request);
    const { id } = await createBooking(request);
    const response = await request.put(`/booking/${id}`, {
        headers: {
            Cookie: `token=${token}`
        },
        data: { ...newBooking(), firstname: 'Updated' }
    });
    await expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.firstname).toBe('Updated');
});

test('DELETE /booking/:id removes a booking', async ({ request }) => {
    const token = await getToken(request);
    const { id } = await createBooking(request);
    const response = await request.delete(`/booking/${id}`, {
        headers: {
            Cookie: `token=${token}`
        }
    });
    await expect(response.status()).toBe(201);
    const getResponse = await request.get(`/booking/${id}`);
    await expect(getResponse.status()).toBe(404);
});

test('Get booking id with missing token', { tag: '@smoke' },async ({ request }) => {
    const { id, payload } = await createBooking(request);
    const response = await request.put(`/booking/${id}`, {
        data: { ...newBooking(), firstname: 'Updated' },
        headers: {
            Cookie: `token=abc123`
        }
    });
    await expect(response.status()).toBe(403);
    const check = await request.get(`/booking/${id}`);
    const body = await check.json();
    expect(body.firstname).toBe(payload.firstname);   
});





