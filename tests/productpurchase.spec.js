
import{test,expect} from '@playwright/test'
import { Signuppage } from '../pages/signuppage'
import data from '../utils/logincredential.json' with{type:'json'}
import datas from'../utils/details.json' with{type:'json'}
import { Loginpage } from '../pages/loginpage'
import { Productpurchase } from '../pages/productpurchase'

test.only('Login with valid credentials -> Select a product under Phones-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const name=datas.name
    const country=datas.country
    const  city=datas.city
    const credit=datas.creditcard
    const months=datas.month
    const year=datas.year
    const sp=new Loginpage(page)
    const sign=new Signuppage(page)
    const purchasing=new Productpurchase(page)
    await sign.navigatetoapplication()
    await sp.logindata(usernamevalue,passwordvalue)
    await purchasing.selectphonesproducts()
    await purchasing.addtocartandpopup()
    await purchasing.orderplace()
    await purchasing.placeorderdetails(name,country,city,credit,months,year)
    await purchasing.purchaseassertion()   
       
})
test.only(' Login with valid credentials -> Select a product under Monitors-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase'
,async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const name=datas.name
    const country=datas.country
    const  city=datas.city
    const credit=datas.creditcard
    const months=datas.month
    const year=datas.year
    const sp=new Loginpage(page)
    const sign=new Signuppage(page)
    const purchasing=new Productpurchase(page)
    await sign.navigatetoapplication()
    await sp.logindata(usernamevalue,passwordvalue)
    await purchasing.selectedmonitorproducts()
    await purchasing.addtocartandpopup()
    await purchasing.orderplace()
    await purchasing.placeorderdetails(name,country,city,credit,months,year)
    await purchasing.purchaseassertion()   
       
})