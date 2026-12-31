import { expect } from "@playwright/test"

export class Loginpage{
    constructor(page)
    {
    this.page=page
    this.loginlink=page.locator('#login2')
    this.loginusernamefield=page.locator('#loginusername')
    this.loginpasswordfield=page.locator('#loginpassword')
    this.loginbuttonfield=page.locator('//button[@onclick="logIn()"]')
    this.loginclose=page.locator('#logInModal .modal-footer').getByRole('button', { name: 'Close' })
    
    }
        async logindata(username,password)
    {
        await this.loginlink.click()
        await this.loginusernamefield.fill(username)
        await this.loginpasswordfield.fill(password)
        await this.loginbuttonfield.click()   
    }
    async loginsucessassertion(){
        await expect(this.page.locator('//a[text()="Log out"]')).toBeVisible()
    }
    async loginfailasssertion(){
        this.page.on('dialog',async dialog=>{        
        expect(dialog.message()).toBe('Wrong password.')
        await dialog.accept()           
        await this.loginbuttonfield.click()
    })
    }
}