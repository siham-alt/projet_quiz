import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { AuthService } from '../../services/auth.service';
import { Score } from '../../models/quiz.model';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="lb-page">

      <!-- ═══════════════════════════════════════
           HERO HEADER CRÉATIF & ASYMÉTRIQUE
           ═══════════════════════════════════════ -->
      <div class="lb-header">
        <div class="hero">
          
          <!-- Arrière-plan typographique géant -->
          <div class="hero-bg-text">CHAMPIONS</div>

          <!-- Étoiles décoratives animées -->
          <div class="creative-star star-1">✦</div>
          <div class="creative-star star-2">✦</div>

          <!-- Gauche : Berry avec découpe oblique -->
          <div class="hero-left">
            <div class="hero-left-content">
              
              <div class="hero-title-block">
                <h1 class="hero-h">Classement</h1>
                <div class="hero-h-accent">Global</div>
                <p class="hero-desc">Serez-vous la prochaine légende à inscrire son nom au sommet ?</p>
              </div>
            </div>
          </div>

          <!-- Badge flottant et tournant à l'intersection -->
          <div class="floating-badge">
            <svg viewBox="0 0 100 100">
              <path id="circlePath" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
              <text><textPath href="#circlePath">✦ KnowZone ✦ TOP PLAYERS</textPath></text>
            </svg>
          </div>

          <!-- Droite : Olive -->
          <div class="hero-right">
            <div class="hero-right-content">
              <div class="hero-right-top">
                <div class="hero-stats-row">
                  <div class="hero-stat">
                    <span class="hero-stat-n">{{ all.length }}</span>
                    <span class="hero-stat-l">Compétiteurs</span>
                  </div>
                  <div class="hero-stat-div"></div>
                  <div class="hero-stat">
                    <span class="hero-stat-n">{{ quizTitles.length }}</span>
                    <span class="hero-stat-l">Quiz Actifs</span>
                  </div>
                </div>
              </div>
              <div class="hero-right-bottom">
                <span class="hero-tag">Mise à jour en continu</span>
                <span class="hero-live">
                  <span class="hero-live-dot"></span>LIVE STATS
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Le reste de la page reste stable et centré -->
      <div class="container">
        <!-- Filters -->
        <div class="lb-filters">
          <div class="filter-group">
            <label>Quiz</label>
            <select [(ngModel)]="selectedQuiz" (ngModelChange)="applyFilter()" class="form-select">
              <option value="">Tous les quiz</option>
              <option *ngFor="let q of quizTitles" [value]="q">{{ q }}</option>
            </select>
          </div>
          <div class="filter-group">
            <label>Période</label>
            <div class="period-btns">
              <button
                *ngFor="let p of periods"
                class="period-btn"
                [class.active]="selectedPeriod === p.value"
                (click)="setPeriod(p.value)"
              >{{ p.label }}</button>
            </div>
          </div>
        </div>

        <!-- Top 3 podium -->
        <div class="podium" *ngIf="filtered.length >= 3">
          <div class="podium-place second">
            <div class="podium-avatar">{{ filtered[1].userName.charAt(0) }}</div>
            <div class="podium-name">{{ filtered[1].userName }}</div>
            <div class="podium-score">{{ filtered[1].score }} pts</div>
            <div class="podium-medal">🥈</div>
            <div class="podium-block" style="height: 90px; background: #C0C0C0">2</div>
          </div>
          <div class="podium-place first">
            <div class="podium-crown">👑</div>
            <div class="podium-avatar gold">{{ filtered[0].userName.charAt(0) }}</div>
            <div class="podium-name">{{ filtered[0].userName }}</div>
            <div class="podium-score">{{ filtered[0].score }} pts</div>
            <div class="podium-medal">🥇</div>
            <div class="podium-block" style="height: 120px; background: var(--berry)">1</div>
          </div>
          <div class="podium-place third">
            <div class="podium-avatar">{{ filtered[2].userName.charAt(0) }}</div>
            <div class="podium-name">{{ filtered[2].userName }}</div>
            <div class="podium-score">{{ filtered[2].score }} pts</div>
            <div class="podium-medal">🥉</div>
            <div class="podium-block" style="height: 70px; background: #CD7F32">3</div>
          </div>
        </div>

        <!-- Table -->
        <div class="lb-table-wrap">
          <table class="lb-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Joueur</th>
                <th>Quiz</th>
                <th>Score</th>
                <th>Réussite</th>
                <th>Temps</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr
                *ngFor="let s of filtered; let i = index"
                [class.current-user]="auth.currentUser && s.userId === auth.currentUser.id"
                [class.top1]="i === 0" [class.top2]="i === 1" [class.top3]="i === 2"
              >
                <td class="rank-cell">
                  <span *ngIf="i === 0">🥇</span>
                  <span *ngIf="i === 1">🥈</span>
                  <span *ngIf="i === 2">🥉</span>
                  <span *ngIf="i >= 3" class="rank-num">#{{ i + 1 }}</span>
                </td>
                <td class="player-cell">
                  <div class="player-avatar">{{ s.userName.charAt(0) }}</div>
                  <span>
                    {{ s.userName }}
                    <small *ngIf="auth.currentUser && s.userId === auth.currentUser.id" class="you-badge">vous</small>
                  </span>
                </td>
                <td class="quiz-cell">{{ s.quizTitle }}</td>
                <td class="score-cell"><strong>{{ s.score }}</strong></td>
                <td class="pct-cell">
                  <div class="mini-bar-wrap">
                    <div class="mini-bar" [style.width]="(s.correctAnswers/s.totalQuestions*100) + '%'"></div>
                  </div>
                  <span>{{ s.correctAnswers }}/{{ s.totalQuestions }}</span>
                </td>
                <td class="time-cell">{{ formatTime(s.timeSpent) }}</td>
                <td class="date-cell">{{ s.date }}</td>
              </tr>
            </tbody>
          </table>

          <div class="empty-lb" *ngIf="filtered.length === 0">
            <p>Aucun score pour ces filtres. Soyez le premier !</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

    :host {
      --berry:   #B23A5D;
      --berry2:  #d4567a;
      --olive:   #9DAA77;
      --rose:    #ffd8e0;
      --vanilla: #f3ece2;
      --peach:   #FBC6A0;
      --td:      #1a0d11;
      --tm:      #4a2535;
      --tl:      #9a7080;
      
      --r-lg: 22px;
      --r-md: 12px;
      --r-sm: 8px;
      --r-full: 9999px;
      --shadow: rgba(74, 37, 53, 0.05);
    }

    .lb-page {
      font-family: 'DM Sans', sans-serif;
      padding-bottom: 80px;
      background: #faf9f6;
    }

    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 0 24px;
    }

    /* ─── HERO HEADER UNIQUE ET CRÉATIF ─── */
    .lb-header {
      width: 100%;
      background: #11070b; /* Fond très sombre pour faire éclater le néo-brutalisme */
      margin-bottom: 60px;
      position: relative;
      overflow: hidden;
    }

    .hero {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      width: 100%;
      min-height: 320px;
      position: relative;
    }

    /* Texte géant en arrière-plan */
    .hero-bg-text {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-family: 'Syne', sans-serif;
      font-size: 11vw;
      font-weight: 800;
      color: transparent;
      -webkit-text-stroke: 1px rgba(255, 255, 255, 0.04);
      pointer-events: none;
      z-index: 0;
      letter-spacing: 0.05em;
    }

    /* Étoiles scintillantes */
    .creative-star {
      position: absolute;
      color: var(--peach);
      font-size: 24px;
      pointer-events: none;
      z-index: 2;
      opacity: 0.6;
    }
    .star-1 { top: 20px; left: 45%; animation: float 3s ease-in-out infinite; }
    .star-2 { bottom: 30px; left: 10%; animation: float 4s ease-in-out infinite 1s; }

    /* Moitié Gauche (Découpe oblique créative) */
    .hero-left {
      background: var(--berry);
      display: flex;
      justify-content: flex-end;
      padding: 60px 50px 60px 40px;
      position: relative;
      z-index: 1;
      /* Création de la coupure diagonale moderne */
      clip-path: polygon(0 0, 100% 0, 88% 100%, 0% 100%);
    }
    .hero-left-content {
      width: 100%;
      max-width: 480px;
      animation: translateX 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Moitié Droite (Arrière-plan décalé) */
    .hero-right {
      background: var(--olive);
      display: flex;
      justify-content: flex-start;
      padding: 60px 40px 60px 80px; /* Plus d'espace à gauche pour compenser l'oblique */
      margin-left: -5%; /* Superposition légère */
    }
    .hero-right-content {
      width: 100%;
      max-width: 400px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      animation: translateXRight 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Badge Rotatif Flottant à l'intersection */
    .floating-badge {
      position: absolute;
      top: 50%;
      left: 53%;
      transform: translate(-50%, -50%);
      width: 100px;
      height: 100px;
      background: var(--vanilla);
      border-radius: 50%;
      z-index: 3;
      box-shadow: 0 10px 30px rgba(0,0,0,0.25);
      padding: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .floating-badge svg {
      animation: rotate 12s linear infinite;
      width: 100%;
      height: 100%;
    }
    .floating-badge text {
      font-family: 'Syne', sans-serif;
      font-size: 9.5px;
      fill: var(--td);
      font-weight: 800;
      letter-spacing: 1.5px;
    }
    .floating-badge path { fill: none; }

    /* Typo & Éléments internes */
    .hero-eyebrow {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.25em;
      text-transform: uppercase;
      color: var(--peach);
      margin-bottom: 16px;
    }
    .hero-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: var(--peach);
    }

    .hero-h {
      font-family: 'Syne', sans-serif;
      font-size: 56px; font-weight: 800;
      color: white;
      line-height: 0.85;
      letter-spacing: -0.04em;
      margin: 0;
    }
    .hero-h-accent {
      font-family: 'Syne', sans-serif;
      font-size: 56px; font-weight: 800;
      color: var(--vanilla);
      line-height: 0.85;
      letter-spacing: -0.04em;
    }
    .hero-desc {
      font-size: 14px;
      font-weight: 400;
      color: rgba(255,255,255,0.75);
      margin-top: 20px;
      line-height: 1.5;
    }

    .hero-right-top {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .hero-right-label {
      font-size: 10px; font-weight: 700;
      letter-spacing: 0.2em; text-transform: uppercase;
      color: rgba(255,255,255,0.6);
    }
    .hero-stats-row {
      display: flex;
      align-items: center;
    }
    .hero-stat {
      display: flex;
      flex-direction: column;
      transition: transform 0.3s ease;
    }
    .hero-stat:hover { transform: translateY(-4px); }
    .hero-stat-n {
      font-family: 'Syne', sans-serif;
      font-size: 52px; font-weight: 800;
      color: white; line-height: 1;
    }
    .hero-stat-l {
      font-size: 10px; font-weight: 600;
      letter-spacing: 0.12em; text-transform: uppercase;
      color: rgba(255,255,255,0.7);
      margin-top: 4px;
    }
    .hero-stat-div {
      width: 1px;
      height: 44px;
      background: rgba(255,255,255,0.25);
      margin: 0 35px;
    }
    .hero-right-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid rgba(255,255,255,0.15);
      padding-top: 16px;
      margin-top: 30px;
    }
    .hero-tag {
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: white;
    }
    .hero-live {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11px; font-weight: 700;
      color: #11070b; 
      background: var(--vanilla);
      padding: 4px 10px;
      border-radius: var(--r-sm);
      letter-spacing: 0.06em;
    }
    .hero-live-dot {
      width: 7px; height: 7px;
      border-radius: 50%;
      background: var(--berry);
      animation: pulse 1.6s ease-in-out infinite;
    }

    /* ─── FILTERS ─── */
    .lb-filters {
      display: flex; gap: 24px; align-items: flex-end; flex-wrap: wrap;
      background: white; border-radius: var(--r-lg);
      padding: 20px 24px; margin-bottom: 40px;
      border: 1.5px solid var(--vanilla);
      box-shadow: 0 4px 16px var(--shadow);
    }
    .filter-group { display: flex; flex-direction: column; gap: 8px; }
    .filter-group label { font-size: 0.82rem; font-weight: 700; text-transform: uppercase; color: var(--tl); }
    .form-select {
      padding: 10px 14px; border: 2px solid var(--vanilla);
      border-radius: var(--r-md); font-size: 0.9rem;
      color: var(--td); outline: none; min-width: 200px;
    }
    .form-select:focus { border-color: var(--berry); }
    .period-btns { display: flex; gap: 6px; }
    .period-btn {
      padding: 8px 16px; border: 1.5px solid var(--vanilla);
      border-radius: var(--r-full); background: white;
      font-size: 0.85rem; font-weight: 500;
      color: var(--tm); cursor: pointer;
    }
    .period-btn.active { background: var(--berry); color: white; border-color: var(--berry); }

    /* PODIUM */
    .podium {
      display: flex; align-items: flex-end; justify-content: center;
      gap: 16px; margin-bottom: 48px; padding: 0 20px;
    }
    .podium-place { display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .podium-crown { font-size: 1.5rem; }
    .podium-avatar {
      width: 52px; height: 52px; border-radius: 50%;
      background: var(--peach); color: white;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.2rem; font-weight: 700;
    }
    .podium-avatar.gold { background: var(--berry); width: 64px; height: 64px; font-size: 1.4rem; }
    .podium-name { font-size: 0.85rem; font-weight: 600; color: var(--td); }
    .podium-score { font-size: 0.78rem; color: var(--tl); }
    .podium-medal { font-size: 1.2rem; }
    .podium-block {
      width: 90px; border-radius: var(--r-sm) var(--r-sm) 0 0;
      display: flex; align-items: center; justify-content: center;
      color: white; font-weight: 700; font-size: 1.2rem;
    }
    .podium-place.first .podium-block { width: 110px; }

    /* TABLE */
    .lb-table-wrap {
      background: white; border-radius: var(--r-lg);
      border: 1.5px solid var(--vanilla);
      overflow: hidden; box-shadow: 0 4px 24px var(--shadow);
    }
    .lb-table { width: 100%; border-collapse: collapse; }
    .lb-table thead { background: var(--vanilla); }
    .lb-table th {
      padding: 14px 16px; text-align: left;
      font-size: 0.78rem; font-weight: 700; text-transform: uppercase;
      letter-spacing: 0.06em; color: var(--tm);
    }
    .lb-table td {
      padding: 14px 16px; border-top: 1px solid var(--vanilla);
      font-size: 0.88rem; color: var(--td);
      vertical-align: middle;
    }
    .lb-table tr:hover td { background: rgba(243,236,226,0.25); }
    .lb-table tr.current-user td { background: rgba(178,58,93,0.03); }
    .lb-table tr.current-user { border-left: 3px solid var(--berry); }

    .rank-cell { font-size: 1.1rem; min-width: 40px; }
    .rank-num { font-weight: 600; color: var(--tl); }
    .player-cell { display: flex; align-items: center; gap: 10px; }
    .player-avatar {
      width: 32px; height: 32px; border-radius: 50%;
      background: var(--peach); color: white;
      display: flex; align-items: center; justify-content: center;
      font-size: 0.82rem; font-weight: 700; flex-shrink: 0;
    }
    .you-badge {
      display: inline-flex; margin-left: 6px;
      background: rgba(178,58,93,0.1); color: var(--berry);
      padding: 2px 8px; border-radius: var(--r-full);
      font-size: 0.7rem; font-weight: 700;
    }
    .quiz-cell { max-width: 200px; font-size: 0.82rem; }
    .score-cell strong { color: var(--berry); font-size: 1rem; }
    .pct-cell { display: flex; flex-direction: column; gap: 4px; min-width: 80px; }
    .mini-bar-wrap { height: 6px; background: var(--vanilla); border-radius: 3px; width: 60px; }
    .mini-bar { height: 100%; background: var(--olive); border-radius: 3px; }
    .pct-cell span { font-size: 0.78rem; color: var(--tl); }
    .time-cell { font-family: monospace; }
    .date-cell { font-size: 0.8rem; color: var(--tl); }

    .empty-lb { padding: 60px; text-align: center; color: var(--tl); }

    /* ANIMATIONS & KEYFRAMES CRÉATIVES */
    @keyframes rotate {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0) scale(1); opacity: 0.4; }
      50%      { transform: translateY(-10px) scale(1.2); opacity: 0.8; }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50%       { opacity: 0.4; transform: scale(0.8); }
    }
    @keyframes translateX {
      from { opacity: 0; transform: translateX(-30px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes translateXRight {
      from { opacity: 0; transform: translateX(30px); }
      to   { opacity: 1; transform: translateX(0); }
    }

    @media (max-width: 900px) {
      .hero { grid-template-columns: 1fr; }
      .hero-left { clip-path: none; padding: 40px 24px; justify-content: center; }
      .hero-right { margin-left: 0; padding: 40px 24px; justify-content: center; }
      .floating-badge { display: none; }
      .hero-bg-text { font-size: 16vw; }
      .quiz-cell, .date-cell { display: none; }
      .podium { gap: 8px; }
      .podium-block { width: 70px !important; }
    }
  `]
})
export class LeaderboardComponent implements OnInit {
  all: Score[] = [];
  filtered: Score[] = [];
  selectedQuiz = '';
  selectedPeriod = 'all';
  quizTitles: string[] = [];

  periods = [
    { label: 'Tout', value: 'all' },
    { label: 'Ce mois', value: 'month' },
    { label: 'Cette semaine', value: 'week' }
  ];

  constructor(
    private dataService: DataService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.all = this.dataService.getScores().sort((a, b) => b.score - a.score);
    this.quizTitles = [...new Set(this.all.map(s => s.quizTitle))];
    this.filtered = [...this.all];
  }

  setPeriod(p: string) {
    this.selectedPeriod = p;
    this.applyFilter();
  }

  applyFilter() {
    let result = [...this.all];
    if (this.selectedQuiz) result = result.filter(s => s.quizTitle === this.selectedQuiz);
    if (this.selectedPeriod !== 'all') {
      const now = new Date();
      result = result.filter(s => {
        const d = new Date(s.date);
        if (this.selectedPeriod === 'week') {
          const week = new Date(now); week.setDate(now.getDate() - 7);
          return d >= week;
        } else {
          const month = new Date(now); month.setMonth(now.getMonth() - 1);
          return d >= month;
        }
      });
    }
    this.filtered = result;
  }

  formatTime(s: number): string {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  }
}