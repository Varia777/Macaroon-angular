import { Component, OnInit } from '@angular/core';
import {MacaroonType} from "./types/macaroon.type";
import {AdvantagesType} from "./types/advantages.type";
import {FormType} from "./types/form-type";
import {MacaroonService} from "./services/macaroon.service";
import {CartService} from "./services/cart.service";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  public macaroons: MacaroonType[] = [];

  constructor(private macaroonService: MacaroonService, public cartService: CartService) {

  }

  ngOnInit() {

    this.macaroons = this.macaroonService.getMacaroon();
  }

  public formValues: FormType = {
    macaroonChoice: '',
    name: '',
    phone: '',
  }

  public scrollTo(target: HTMLElement): void {
    target.scrollIntoView({behavior: 'smooth'});
  }

  public addToCart(macaroon: MacaroonType, target: HTMLElement): void {
    this.scrollTo(target);
    this.formValues.macaroonChoice = macaroon.title.toUpperCase();
    this.cartService.count++;
    const price: number = parseFloat(macaroon.price);
    this.cartService.total = this.cartService.total + price;
    alert(`${macaroon.title} добавлен в корзину!`);
  }



  public showPresent: boolean = true;

  public phoneNumber: string = '375293689868';

  public instagramLink: string = 'https://www.instagram.com/';

  public createOrder(): void {
    if (!this.formValues.macaroonChoice) {
      alert('Выберите макарун');
      return;
    }
    if (!this.formValues.name) {
      alert('Заполните имя');
      return;
    }
    if (!this.formValues.phone) {
      alert('Укажите телефон');
      return;
    }
    alert('Спасибо за заказ!');
    this.formValues = {
      macaroonChoice: '',
      name: '',
      phone: '',
    }
  }
}
