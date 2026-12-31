import { expect } from '@playwright/test'
import { Loginpage } from './loginpage'

export class Productpurchase{
    constructor(page){
        this.page=page
        this.phones=page.locator('//a[text()="Phones"]')
        this.selectphone=page.locator('//a[text()="Samsung galaxy s6"]')
        this.addtocart=page.locator('//a[text()="Add to cart"]')
        this.cartlink=page.locator('#cartur')
        this.placeorder=page.locator('//button[text()="Place Order"]')
        this.nameone=page.locator('#name')
        this.countryone=page.locator('#country')
        this.cityone=page.locator('#city')
        this.creditcardone=page.locator('#card')
        this.monthone=page.locator('#month')
        this.yearone=page.locator('#year')
        this.purchasebutton=page.locator('//button[text()="Purchase"]')
        this.verifyheading=page.locator('//h2[text()="Thank you for your purchase!"]')
        this.monitors=page.locator('//a[text()="Monitors"]')
        this.selectedmonitor=page.locator('//a[text()="Apple monitor 24"]')
        this.clickok=page.locator('//button[text()="OK"]')
    }
    async selectphonesproducts(){
        await this.phones.click()
        await this.selectphone.click()
    }
    async selectedmonitorproducts(){
     await this.monitors.click()
     await this.selectedmonitor.click()
    }
    async addtocartandpopup(){
        await this.addtocart.click()
        this.page.once('dialog',async dilogbox=>{
        expect(dilogbox.message()).toBe('Product added.')
        await dilogbox.accept()
        await this.addtocart.click()
        
    })   
    await this.cartlink.click()
     
    }
    async orderplace(){
        await this.placeorder.click()

    }
    async placeorderdetails(name,country,city,card,months,year){
        await this.nameone.fill(name)
        await this.countryone.fill(country)
        await this.cityone.fill(city)
        await this.creditcardone.fill(card)
        await this.monthone.fill(months)
        await this.yearone.fill(year)
        await this.purchasebutton.click()

    }
    async purchaseassertion(){
        await expect(this.verifyheading).toHaveText('Thank you for your purchase!')
        await this.clickok.click()
        
        
    }
}