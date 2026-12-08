export class RegisterPage {
 constructor(page){this.page=page;this.name=page.locator('[name="name"]');this.email=page.locator('[name="email"]');this.password=page.locator('[name="password"]');this.confirm=page.locator('[name="confirmPassword"]');this.submit=page.getByRole('button',{name:'Register'});this.message=page.locator('#message');}
 async open(){await this.page.goto('/#/register');}
 async register(data){await this.name.fill(data.name);await this.email.fill(data.email);await this.password.fill(data.password);await this.confirm.fill(data.confirmPassword);await this.submit.click();}
}