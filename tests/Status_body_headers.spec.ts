import {test, expect} from '@playwright/test';   

test('validate status, body and headers', async({request})=>{
const response = await request.get('https://jsonplaceholder.typicode.com/posts/2');

expect(response.status()).toBe(200);
 const body = await response.json();
 expect(body).toMatchObject({id: 2, userId: 1, title: 'qui est esse', body: 'est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla'});

 expect(body.title).toBe('qui est esse');

 expect(response.headers()['content-type']).toBe('application/json; charset=utf-8');



})