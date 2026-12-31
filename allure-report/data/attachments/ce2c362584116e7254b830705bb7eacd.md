# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpurchase.spec.js >> Login with valid credentials -> Select a product under Phones-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase
- Location: tests\productpurchase.spec.js:9:6

# Error details

```
TypeError: Cannot read properties of undefined (reading 'tohavetext')
```

# Page snapshot

```yaml
- generic [ref=f3e1]:
  - dialog "Place order" [active] [ref=f3e2]:
    - document [ref=f3e3]:
      - generic [ref=f3e4]:
        - generic [ref=f3e5]:
          - heading "Place order" [level=5] [ref=f3e6]
          - button "Close" [ref=f3e7] [cursor=pointer]: ×
        - generic [ref=f3e9]:
          - generic [ref=f3e10]: "Total: 360"
          - generic [ref=f3e11]:
            - generic [ref=f3e12]: "Name:"
            - 'textbox "Total: 360 Name:" [ref=f3e13]': shilpa
          - generic [ref=f3e14]:
            - generic [ref=f3e15]: "Country:"
            - textbox "Country:" [ref=f3e16]: india
          - generic [ref=f3e17]:
            - generic [ref=f3e18]: "City:"
            - textbox "City:" [ref=f3e19]: Kochi
          - generic [ref=f3e20]:
            - generic [ref=f3e21]: "Credit card:"
            - textbox "Credit card:" [ref=f3e22]: "1234567890"
          - generic [ref=f3e23]:
            - generic [ref=f3e24]: "Month:"
            - textbox "Month:" [ref=f3e25]: june
          - generic [ref=f3e26]:
            - generic [ref=f3e27]: "Year:"
            - textbox "Year:" [ref=f3e28]: "2026"
        - generic [ref=f3e30]:
          - button "Close" [ref=f3e31]
          - button "Purchase" [ref=f3e32]
  - text:             
  - navigation [ref=f3e33]:
    - generic [ref=f3e34]:
      - link "PRODUCT STORE" [ref=f3e35] [cursor=pointer]:
        - /url: index.html
      - list [ref=f3e38]:
        - listitem [ref=f3e39]:
          - link "Home (current)" [ref=f3e40] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=f3e41]: (current)
        - listitem [ref=f3e42]:
          - link "Contact" [ref=f3e43] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e44]:
          - link "About us" [ref=f3e45] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e46]:
          - link "Cart" [ref=f3e47] [cursor=pointer]:
            - /url: "#"
        - listitem
        - listitem [ref=f3e48]:
          - link "Log out" [ref=f3e49] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e50]:
          - link "Welcome shilpa1njj230p02" [ref=f3e51] [cursor=pointer]:
            - /url: "#"
        - listitem
  - generic [ref=f3e53]:
    - generic [ref=f3e54]:
      - heading "Products" [level=2] [ref=f3e55]
      - table [ref=f3e57]:
        - rowgroup [ref=f3e58]:
          - row [ref=f3e59]:
            - columnheader "Pic" [ref=f3e60]
            - columnheader "Title" [ref=f3e61]
            - columnheader "Price" [ref=f3e62]
            - columnheader "x" [ref=f3e63]
        - rowgroup [ref=f3e64]:
          - row [ref=f3e65]:
            - cell [ref=f3e66]
            - cell "Samsung galaxy s6" [ref=f3e68]
            - cell "360" [ref=f3e69]
            - cell [ref=f3e70]:
              - link "Delete" [ref=f3e71] [cursor=pointer]:
                - /url: "#"
    - generic [ref=f3e72]:
      - heading "Total" [level=2] [ref=f3e73]
      - heading "360" [level=3] [ref=f3e76]
      - button "Place Order" [ref=f3e77]
  - generic [ref=f3e79]:
    - generic [ref=f3e82]:
      - heading "About Us" [level=4] [ref=f3e83]
      - paragraph [ref=f3e84]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f3e87]:
      - heading "Get in Touch" [level=4] [ref=f3e88]
      - paragraph [ref=f3e89]: "Address: 2390 El Camino Real"
      - paragraph [ref=f3e90]: "Phone: +440 123456"
      - paragraph [ref=f3e91]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f3e95]
  - contentinfo [ref=f3e97]:
    - paragraph [ref=f3e98]: Copyright © Product Store
  - generic [ref=f3e101]:
    - heading "Thank you for your purchase!" [level=2] [ref=f3e107]
    - paragraph [ref=f3e108]: "Id: 2820900Amount: 360 USDCard Number: 1234567890Name: shilpaDate: 17/11/2026"
    - button "OK" [ref=f3e111]
```

# Test source

```ts
  1  | import { expect } from '@playwright/test'
  2  | import { Loginpage } from './loginpage'
  3  | 
  4  | export class Productpurchase{
  5  |     constructor(page){
  6  |         this.page=page
  7  |         this.selectproduct=page.locator('//a[text()="Samsung galaxy s6"]')
  8  |         this.addtocart=page.locator('//a[text()="Add to cart"]')
  9  |         this.cartlink=page.locator('#cartur')
  10 |         this.placeorder=page.locator('//button[text()="Place Order"]')
  11 |         this.nameone=page.locator('#name')
  12 |         this.countryone=page.locator('#country')
  13 |         this.cityone=page.locator('#city')
  14 |         this.creditcardone=page.locator('#card')
  15 |         this.monthone=page.locator('#month')
  16 |         this.yearone=page.locator('#year')
  17 |         this.purchasebutton=page.locator('//button[text()="Purchase"]')
  18 |         this.verifyheading=page.locator('//h2[text()="Thank you for your purchase!"]')
  19 |     }
  20 |     async selectproducts(){
  21 |         await this.selectproduct.click()
  22 |         await this.addtocart.click()
  23 |         this.page.once('dialog',async dilogbox=>{
  24 |         expect(dilogbox.message()).toBe('Product added.')
  25 |         await dilogbox.accept()
  26 |         await this.addtocart.click()
  27 |         
  28 |     })   
  29 |     await this.cartlink.click()
  30 |      
  31 |     }
  32 |     async orderplace(){
  33 |         await this.placeorder.click()
  34 | 
  35 |     }
  36 |     async placeorderdetails(name,country,city,card,months,year){
  37 |         await this.nameone.fill(name)
  38 |         await this.countryone.fill(country)
  39 |         await this.cityone.fill(city)
  40 |         await this.creditcardone.fill(card)
  41 |         await this.monthone.fill(months)
  42 |         await this.yearone.fill(year)
  43 |         await this.purchasebutton.click()
  44 | 
  45 |     }
  46 |     async purchaseassertion(){
> 47 |         await (expect.verifyheading).tohavetext('Thank you for your purchase!')
     |                                      ^ TypeError: Cannot read properties of undefined (reading 'tohavetext')
  48 |     }
  49 | }
```