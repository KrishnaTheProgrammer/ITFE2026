import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { EpisodeCardComponent } from './components/episode-card/episode-card.component';
import { EpisodesSectionComponent } from './components/episodes-section/episodes-section.component';
import { CulturesSectionComponent } from './components/cultures-section/cultures-section.component';
import { AuthModalComponent } from './components/auth-modal/auth-modal.component';
import { EpisodeModalComponent } from './components/episode-modal/episode-modal.component';
import { MissionFooterComponent } from './components/mission-footer/mission-footer.component';
import { DriftAnalyzerComponent } from './components/drift-analyzer/drift-analyzer.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HeroComponent,
    EpisodeCardComponent,
    EpisodesSectionComponent,
    CulturesSectionComponent,
    AuthModalComponent,
    EpisodeModalComponent,
    MissionFooterComponent,
    DriftAnalyzerComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
