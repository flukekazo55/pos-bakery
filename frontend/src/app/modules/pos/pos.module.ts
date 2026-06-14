import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { PosEffects } from '../../shared/stores/pos/pos.effect';
import {
  POS_FEATURE_KEY,
  posReducer,
} from '../../shared/stores/pos/pos.reducer';
import { PosComponent } from './pos.component';

const routes: Routes = [{ path: '', component: PosComponent }];

@NgModule({
  declarations: [PosComponent],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes),
    StoreModule.forFeature(POS_FEATURE_KEY, posReducer),
    EffectsModule.forFeature([PosEffects]),
  ],
})
export class PosModule {}
