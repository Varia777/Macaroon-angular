import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MacaroonType} from "../../types/macaroon.type";

@Component({
  selector: 'macaroon-card',
  templateUrl: './macaroon-card.component.html',
  styleUrls: ['./macaroon-card.component.scss']
})
export class MacaroonCardComponent implements OnInit {

  @Input() macaroon: MacaroonType;
  @Output() addToCartEvent: EventEmitter<MacaroonType> = new EventEmitter<MacaroonType>();
  constructor() {
    this.macaroon = {
      image: '',
      title: '',
      price: '',
    }
  }

  ngOnInit(): void {
  }
  addMacaroonToCart(): void {
    this.addToCartEvent.emit(this.macaroon);
  }
}
