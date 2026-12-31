import { Addtocart } from "../pages/addtocartpage"
import { Loginpage } from "../pages/loginpage"
import { Signuppage } from "../pages/signuppage"
import{test,expect}from '@playwright/test'
import data from '../utils/logincredential.json' with{type:'json'}

test.only('Login with valid credentials -> Select a product -> Add to Cart -> Click "ok" on the popup',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const sp=new Loginpage(page)
    const sign=new Signuppage(page)
    await sign.navigatetoapplication()
    await sp.logindata(usernamevalue,passwordvalue)
    const car=new Addtocart(page)
    await car.chooseproduct()
    //await car.productassertion()
    await car.cartbigbuttonpress()
    await car.clickaddtocartbuttonpress()
    await car.productassertion()


})