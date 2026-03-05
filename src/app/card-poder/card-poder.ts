import { Component, input } from "@angular/core";
import { Poder } from "../models/poder.model";

@Component({
  selector: "app-card-poder",
  imports: [],
  templateUrl: "./card-poder.html",
  styleUrl: "./card-poder.css",
})
export class CardPoder {
  poder = input.required<Poder>()
}
