import { Component } from '@angular/core';
import {MacaroonType} from "./types/macaroon.type";
import {AdvantagesType} from "./types/advantages.type";
import {FormType} from "./types/form-type";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  public macaroons: MacaroonType[] = [
    {
      image: 'macaroon1.png',
      title: 'Макарун с малиной',
      price: '1 шт. 1,70 руб',
    },
    {
      image: 'macaroon2.png',
      title: 'Макарун с манго',
      price: '1 шт. 1,70 руб',
    },
    {
      image: 'macaroon3.png',
      title: 'Пирог с ванилью',
      price: '1 шт. 1,70 руб',
    },
    {
      image: 'macaroon4.png',
      title: 'Пирог с фисташками',
      price: '1 шт. 1,70 руб',
    },
  ];

  public advantages: AdvantagesType[] = [
    {
      circle: 1,
      title: 'Лучшие продукты',
      description: 'Мы честно готовим макаруны только из натуральных и качественных продуктов. Мы не используем консерванты, ароматизаторы и красители.',
    },
    {
      circle: 2,
      title: 'Много вкусов',
      description: 'Наша задача – предоставить вам широкое разнобразие вкусов. Вы удивитесь, но у нас более 70 вкусов пироженок',
    },
    {
      circle: 3,
      title: 'Бисквитное тесто',
      description: 'Все пирожные готовятся на бисквитном тесте с качественным сливочным маслом 82,5%. В составе нет маргарина и дрожжей!'
    },
    {
      circle: 4,
      title: 'Честный продукт',
      description: 'Вкус, качество и безопасность наших пирогов подтверждена декларацией о соответствии, которую мы получили 22.06.2016 г.'
    }
  ];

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
  }

  public showPresent: boolean = true;

  public phoneNumber: string = '+375 (29) 368-98-68';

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
