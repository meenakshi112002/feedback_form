import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';

import { App } from './app/app';
import { Home } from './app/home/home';
import { Feedback } from './app/feedback/feedback';
import { ThankYou } from './app/thank-you/thank-you';
import { Admin } from './app/admin/admin';
import { AdminAnalytics } from './app/admin-analytics/admin-analytics';

const routes = [
  { path: '', component: Home },
  { path: 'feedback', component: Feedback },
  { path: 'thank-you', component: ThankYou },
  { path: 'admin', component: Admin },
  { path: 'AdminAnalytics', component: AdminAnalytics }
];

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(HttpClientModule)  // ✅ Provide HttpClient globally
  ]
});
