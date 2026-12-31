import { expect } from '@playwright/test'

export class Addtocart{
    constructor(page){
        this.page=page
        this.product1=page.getByRole('link',{name:'Nokia lumia 1520'})
        this.addtocartprod=page.getByRole('link',{name:'Add to cart'})
        this.nextpageproucttite=page.locator('.name')
        this.addtocartbutton=page.locator('//a[text()="Add to cart"]')
    }
    async chooseproduct(){
        await this.product1.click()
    }
    async cartbigbuttonpress(){
        await this.addtocartprod.click()
    }
    async productassertion(){
    await expect(this.nextpageproucttite).toHaveText('Nokia lumia 1520')
    }
    async clickaddtocartbuttonpress(){
       
        this.page.on('dialog',async dilogbox=>{
        const message=dilogbox.message()
        expect(dilogbox.message()).toBe('Product added.')
        expect(message).toBe('Product added.')
        await dilogbox.accept()        
    })
    await this.addtocartbutton.click()
    }
}
/*git init -for initializing the git
git status-then which code is not pushed in to git */