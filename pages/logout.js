import { expect } from '@playwright/test'
import { Loginpage } from './loginpage'

export class Logout{
    constructor(page){
        this.page=page
        this.logout=page.locator('#logout2')
        this.loginpage=new Loginpage(page)
          }
    async logoutclick(){
        await this.logout.click()
    }
    async logoutsucessassertion(){
       await expect(this.loginpage.loginlink).toBeVisible()//loginlink called from loginpage
    }


}