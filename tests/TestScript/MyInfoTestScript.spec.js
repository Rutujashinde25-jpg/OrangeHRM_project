
import { test, expect } from "@playwright/test";

import { LoginAction } from "../PageAction/LoginPageAction.spec.js";
import { MyInfoAction } from "../PageAction/MyInfoPageAction.spec.js";

test("Update My Info Personal Details", async ({ page }) => {

    const loginActionRef = new LoginAction(page, expect);
    const myinfo = new MyInfoAction(page, expect);

    await loginActionRef.launchbrowserandgotourl(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    await loginActionRef.enterusername('Admin');
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.clickloginbutton();
    await expect(page).toHaveURL(/dashboard/);
    await myinfo.clickmyinfo();
    await myinfo.enterfirstname("Rushikesh");
    await myinfo.entermiddlename("Ajay");
    await myinfo.enterlastname("Chaudhari");

    await myinfo.enteremployeeid("1234567");
    await myinfo.enterotherid("RUSHIKESH");
    await myinfo.enterdriverslicense("R3231231");
    await myinfo.selectnationality("Indian");
    await myinfo.selectmaritalstatus("Single");
    await myinfo.selectmale();
    await myinfo.clicksavebutton();

});
