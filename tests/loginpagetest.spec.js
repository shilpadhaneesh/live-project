
import{test,expect} from '@playwright/test'
import { Signuppage } from '../pages/signuppage'
import data from '../utils/logincredential.json' with{type:'json'}
import { Loginpage } from '../pages/loginpage'


test.only('Verify login with valid credentials',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const sp=new Loginpage(page)
    const sign=new Signuppage(page)
    await sign.navigatetoapplication()
    await sp.logindata(usernamevalue,passwordvalue)
    await sp.loginsucessassertion()    
})
test.only('Verify login with invalid username and valid password',async({page})=>{
    const usernamevalue=data.invalidusername
    const passwordvalue=data.validpassword
    const sp=new Loginpage(page)
    const sign=new Signuppage(page)
    await sign.navigatetoapplication()
    await sp.logindata(usernamevalue,passwordvalue)
    await sp.loginfailasssertion()    
})
test.only('Verify login with valid username and invalid password',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.invalidpassword
    const sp=new Loginpage(page)
    const sign=new Signuppage(page)
    await sign.navigatetoapplication()
    await sp.logindata(usernamevalue,passwordvalue)
    await sp.loginfailasssertion()     
})
test.only('Verify login with invalid username and invalid password',async({page})=>{
    const usernamevalue=data.invalidusername
    const passwordvalue=data.invalidpassword
    const sp=new Loginpage(page)
    const sign=new Signuppage(page)
    await sign.navigatetoapplication()
    await sp.logindata(usernamevalue,passwordvalue)
    await sp.loginfailasssertion()      
})