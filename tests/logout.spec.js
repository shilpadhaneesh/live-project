import{test,expect} from '@playwright/test'
import { Signuppage } from '../pages/signuppage'
import data from '../utils/logincredential.json' with{type:'json'}
import { Loginpage } from '../pages/loginpage'
import { Logout } from '../pages/logout'

test.only('Login with valid credentials -> Logout',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const sp=new Loginpage(page)
    const sign=new Signuppage(page)
    await sign.navigatetoapplication()
    await sp.logindata(usernamevalue,passwordvalue)
    const logoff=new Logout(page)
    await logoff.logoutclick()
    await logoff.logoutsucessassertion()

})