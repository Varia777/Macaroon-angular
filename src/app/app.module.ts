import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {FormsModule} from "@angular/forms";
import { AdvantagesComponent } from './components/advantages/advantages.component';
import { MacaroonCardComponent } from './components/macaroon-card/macaroon-card.component';
import { ButtonEffectsDirective } from './directives/button-effects.directive';
import { ClipTextPipe } from './pipes/clip-text.pipe';
import { FormatPhonePipe } from './pipes/format-phone.pipe';

@NgModule({
  declarations: [
    AppComponent,
    AdvantagesComponent,
    MacaroonCardComponent,
    ButtonEffectsDirective,
    ClipTextPipe,
    FormatPhonePipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
