import {AdminPage} from '../pageobject/AdminPage.spec.js';

export class AdminAction extends AdminPage {
   /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {
     super(page,expect);

     
    
  }


  async clickadmin() {
    await this.admintab.scrollIntoViewIfNeeded();
    await this.admintab.click();
  }

  async clickuserroledropdownarrow() {
    await this.useerroledropdownarrow.scrollIntoViewIfNeeded();
    await this.useerroledropdownarrow.click();
  }

   async clickuserroledropdownvalueadmin() { 
      await this.userroledropdownvalueadmin.scrollIntoViewIfNeeded();
      await this.userroledropdownvalueadmin.click();
   }

   async clicksearchbutton() {
      await this.searchbutton.scrollIntoViewIfNeeded();
      await this.searchbutton.click();
   }

   async getrecordfoundtextaftersearch() {
      await this.recordfoundtextaftersearch.scrollIntoViewIfNeeded();
      var recordFoundText = await this.recordfoundtextaftersearch.textContent();
      await this.expect(recordFoundText).toContain("Record Found");
   }
  

}

