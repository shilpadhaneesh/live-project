
import{test,expect} from '@playwright/test'
import { Signuppage } from '../pages/signuppage'
import data from '../utils/signupcredentials.json' with {type:'json'}


test.only('Sign Up -> Enter Data -> Click Sign Up',async({page})=>{
    const usernamevalue=`${data.validusername}${Date.now()}`
    //const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const sp=new Signuppage(page)
    await sp.navigatetoapplication()
    await sp.waitforsignupsucessdialog()
    await sp.signupdata(usernamevalue,passwordvalue) 
    await sp.signupsubmitbutton()
    await sp.signupassertcheck()
      
})


test.only('Sign Up -> Enter Data -> Click Close',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const sp=new Signuppage(page)
    await sp.navigatetoapplication()
    await sp.signupdata(usernamevalue,passwordvalue)
    await sp.signupclosebutton() 
    await sp.closebuttonassertion()
})
