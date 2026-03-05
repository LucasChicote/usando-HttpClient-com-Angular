import { CardPoder } from '../card-poder/card-poder';
import { Component, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { ApiService } from "../service/api.service";


@Component({
  selector: "app-poderes-list",
  imports: [CardPoder],
  templateUrl: "./poderes-list.html",
})
export class PoderesList {
  service = inject(ApiService);
  poderes = toSignal(this.service.getPoderes());
}
