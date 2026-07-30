import { Component, OnInit, computed, signal } from '@angular/core';
import { Ingredient } from '../models/models';
import { DataService } from '../services/data.service';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  template: `
    <main class="page container build-page">
      <header class="intro">
        <h1>Build Your Pizza</h1>
        <p>Pizzeria now gives you options to build your own pizza. Customize your pizza by choosing ingredients from the list given below.</p>
      </header>

      <section class="ingredients-table card">
        @if (loading()) { <div class="empty">Loading ingredients...</div> }
        @for (item of ingredients(); track item.id) {
          <label class="ingredient-row" [class.selected-row]="isSelected(item)">
            <div class="image-cell"><img [src]="item.image" [alt]="item.tname" (error)="fallback($event)"></div>
            <div class="name-cell">{{ item.tname }}</div>
            <div class="price-cell">₹{{ item.price }}</div>
            <div class="check-cell">
              <input type="checkbox" [checked]="isSelected(item)" (change)="toggle(item)" [attr.aria-label]="'Add ' + item.tname">
              <span>Add</span>
            </div>
          </label>
        }
      </section>

      <section class="builder-footer">
        <div class="selection-summary">
          @if (selected().length) {
            <strong>Selected:</strong>
            <span>{{ selectedNames() }}</span>
          } @else {
            <span>Select ingredients to customize your pizza.</span>
          }
        </div>
        <div class="total">Total Cost: <strong>₹{{ total() }}</strong></div>
        <button class="build-button" (click)="build()">{{ added() ? 'Added to Cart ✓' : 'Build Ur Pizza' }}</button>
      </section>
    </main>
  `,
  styles: [`
    .build-page{max-width:930px}
    .intro{text-align:center;margin-bottom:27px}.intro h1{font-size:36px;font-weight:500;margin:0 0 13px}.intro p{max-width:830px;margin:auto;line-height:1.6;color:#444}
    .ingredients-table{border-radius:0;overflow:hidden;border:1px solid #ddd;box-shadow:none}
    .ingredient-row{display:grid;grid-template-columns:155px 1fr 120px 115px;align-items:center;min-height:120px;border-bottom:1px solid #ddd;background:#fff;transition:.15s}
    .ingredient-row:last-child{border-bottom:0}.ingredient-row:hover,.selected-row{background:#fffaf0}
    .image-cell{height:119px;padding:10px;display:grid;place-items:center}.image-cell img{width:125px;height:92px;object-fit:cover;border-radius:2px}
    .name-cell{font-size:16px;font-weight:600;padding:15px}.price-cell{font-weight:700;text-align:center;color:#333}
    .check-cell{display:flex;align-items:center;justify-content:center;gap:9px;color:#d68600;font-weight:700}.check-cell input{width:18px;height:18px;accent-color:#f6a800;cursor:pointer}
    .builder-footer{display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:22px;padding:25px 0}.selection-summary{font-size:14px;color:#666;overflow:hidden}.selection-summary span{margin-left:7px}.total{font-size:21px;color:#333}.total strong{color:#d68600}
    .build-button{border:0;background:#111;color:#f6a800;font-weight:700;padding:13px 21px;border-radius:3px;cursor:pointer}.build-button:hover{background:#262626}
    @media(max-width:650px){.ingredient-row{grid-template-columns:100px 1fr 70px 75px;min-height:95px}.image-cell{height:94px}.image-cell img{width:80px;height:65px}.name-cell{padding:8px;font-size:14px}.builder-footer{grid-template-columns:1fr;text-align:center}.check-cell{gap:4px}.selection-summary span{margin-left:0;display:block}}
  `]
})
export class BuildComponent implements OnInit {
  readonly basePrice = 200;
  readonly ingredients = signal<Ingredient[]>([]);
  readonly selected = signal<Ingredient[]>([]);
  readonly loading = signal(true);
  readonly added = signal(false);
  readonly total = computed(() => this.basePrice + this.selected().reduce((sum, item) => sum + item.price, 0));

  constructor(private readonly data: DataService, private readonly cart: CartService) {}

  ngOnInit(): void {
    this.data.getIngredients().subscribe({
      next: (items) => { this.ingredients.set(items); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  isSelected(item: Ingredient): boolean {
    return this.selected().some((selectedItem) => selectedItem.id === item.id);
  }

  toggle(item: Ingredient): void {
    this.selected.update((items) => this.isSelected(item)
      ? items.filter((selectedItem) => selectedItem.id !== item.id)
      : [...items, item]);
  }

  selectedNames(): string {
    return this.selected().map((item) => item.tname).join(', ');
  }

  build(): void {
    this.cart.addCustomPizza('Custom Pizza', this.total(), this.selected().map((item) => item.tname));
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1200);
  }

  fallback(event: Event): void {
    (event.target as HTMLImageElement).src = 'https://placehold.co/150x100?text=Ingredient';
  }
}
