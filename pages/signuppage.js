import { expect } from "@playwright/test"

export class Signuppage{
    constructor(page)
    {
    this.page=page
    this.signuplink=page.locator('#signin2')
    this.usernamefield=page.locator('#sign-username')
    this.passwordfield=page.locator('#sign-password')
    this.signupfield=page.locator('//button[text()="Sign up"]')
    this.signupclose=page.locator('#signInModal .modal-footer').getByRole('button', { name: 'Close' })
    this.signupform=page.locator('#signInModal')
    
    }
    async navigatetoapplication()
    {
        await this.page.goto('https://www.demoblaze.com')
    }
    async signupdata(username,password)
    {
        await this.signuplink.click()
        await this.usernamefield.fill(username)
        await this.passwordfield.fill(password)
               
    }
    async signupsubmitbutton(){
        await this.signupfield.click() 
    }
     async waitforsignupsucessdialog(){
        this.page.once('dialog',async (dialog)=>{        
        expect(dialog.message()).toBe('Sign up successful.')
        await dialog.accept()   
       // await expect(this.signupclose).toBeHidden()     
        })
    }  
    async signupassertcheck(){
        await expect(this.signupclose).toBeHidden() 

    }  
   async signupclosebutton(username,password){
       await this.signupclose.click()
   }
   async closebuttonassertion(){
    await expect(this.signupform).toBeHidden()
    //await expect(this.page).toHaveURL('https://www.demoblaze.com')
   }
}



