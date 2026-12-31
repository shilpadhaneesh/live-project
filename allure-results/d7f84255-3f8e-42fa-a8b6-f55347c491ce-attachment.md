# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: addtocartpage.spec.js >> Login with valid credentials -> Select a product -> Add to Cart -> Click "ok" on the popup
- Location: tests\addtocartpage.spec.js:9:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('link', { name: 'Nokia lumia 1520' })
Expected: "Nokia lumia 1520"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" getByRole('link', { name: 'Nokia lumia 1520' }) with timeout 5000ms
  - waiting for getByRole('link', { name: 'Nokia lumia 1520' })

```

```yaml
- navigation:
  - link "PRODUCT STORE":
    - /url: index.html
    - img
    - text: PRODUCT STORE
  - list:
    - listitem:
      - link "Home (current)":
        - /url: index.html
    - listitem:
      - link "Contact":
        - /url: "#"
    - listitem:
      - link "About us":
        - /url: "#"
    - listitem:
      - link "Cart":
        - /url: cart.html
    - listitem
    - listitem:
      - link "Log out":
        - /url: "#"
    - listitem:
      - link "Welcome shilpa1njj230p02":
        - /url: "#"
    - listitem
- list:
  - listitem
  - listitem
  - listitem
- link:
  - /url: "#myCarousel-2"
- link:
  - /url: "#myCarousel-2"
- heading "Nokia lumia 1520" [level=2]
- separator
- heading "$820 *includes tax" [level=3]
- separator
- list:
  - listitem
- strong: Product description
- paragraph: The Nokia Lumia 1520 is powered by 2.2GHz quad-core Qualcomm Snapdragon 800 processor and it comes with 2GB of RAM.
- separator
- link "Add to cart":
  - /url: "#"
- heading "About Us" [level=4]
- paragraph: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
- heading "Get in Touch" [level=4]
- paragraph: "Address: 2390 El Camino Real"
- paragraph: "Phone: +440 123456"
- paragraph: "Email: demo@blazemeter.com"
- heading "PRODUCT STORE" [level=4]:
  - img
  - text: PRODUCT STORE
- contentinfo:
  - paragraph: Copyright © Product Store
```

# Test source

```ts
  1  | import { expect } from "allure-playwright";
  2  | 
  3  | export class Addtocart{
  4  |     constructor(page){
  5  |         this.page=page
  6  |         this.product1=page.getByRole('link',{name:'Nokia lumia 1520'})
  7  |         this.addtocartprod=page.getByRole('link',{name:'Add to cart'})
  8  |     }
  9  |     async chooseproduct(){
  10 |         await this.product1.click()
  11 |     }
  12 |     async cartbigbuttonpress(){
  13 |         await this.addtocartprod.click()
  14 |     }
  15 |     async productassertion(){
> 16 |     await expect(this.product1).toHaveText('Nokia lumia 1520')
     |                                 ^ Error: expect(locator).toHaveText(expected) failed
  17 |     }
  18 | 
  19 | 
  20 | 
  21 | }
```