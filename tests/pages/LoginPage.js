export class LoginPage {
 constructor(page){this.page=page;this.email=page.locator('[name="email"]');this.password=page.locator('[name="password"]');this.submit=page.getByRole('button',{name:'Sign in'});this.message=page.locator('#message');}
 async open(){await this.page.goto('/#/login');}
 async login(email,password){await this.email.fill(email);await this.password.fill(password);await this.submit.click();}
}