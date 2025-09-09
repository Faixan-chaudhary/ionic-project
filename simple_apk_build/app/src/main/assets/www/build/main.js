webpackJsonp([0],{

/***/ 123:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return EventDateAttendeesPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__ngx_translate_core__ = __webpack_require__(27);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_event_date_attendees_event_date_attendees__ = __webpack_require__(220);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_global_functions_global_functions__ = __webpack_require__(31);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_grant_access_grant_access__ = __webpack_require__(132);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__angular_forms__ = __webpack_require__(22);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_operators__ = __webpack_require__(223);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_operators___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_7_rxjs_operators__);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};








var EventDateAttendeesPage = /** @class */ (function () {
    function EventDateAttendeesPage(navCtrl, navParams, translate, loading, alertCtrl, eventDateAttendeesProvider, grantAccessProvider, globalFunctions) {
        var _this = this;
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.translate = translate;
        this.loading = loading;
        this.alertCtrl = alertCtrl;
        this.eventDateAttendeesProvider = eventDateAttendeesProvider;
        this.grantAccessProvider = grantAccessProvider;
        this.globalFunctions = globalFunctions;
        this.attendees = [];
        this.filteredAttendeesList = [];
        this.searching = false;
        this.searchControl = new __WEBPACK_IMPORTED_MODULE_6__angular_forms__["a" /* FormControl */]();
        this.searchControl.valueChanges
            .pipe(Object(__WEBPACK_IMPORTED_MODULE_7_rxjs_operators__["debounceTime"])(700))
            .subscribe(function (searchTearm) {
            _this.searching = false;
            _this.filterAttendees(searchTearm);
        });
        this.eventDate = navParams.get('eventDate');
        var loadingDialogTitle;
        this.translate.get('Loading ...').subscribe(function (value) {
            loadingDialogTitle = value;
        });
        var loader = this.loading.create({
            content: loadingDialogTitle,
        });
        loader.present().then(function () {
            _this.eventDateAttendeesProvider.getAttendees(_this.eventDate.eventDateReference).subscribe(function (eventDateAttendeesProviderResult) {
                loader.dismiss();
                if (eventDateAttendeesProviderResult["type"] == "error") {
                    _this.globalFunctions.showErrorAlert(eventDateAttendeesProviderResult["message"]);
                }
                else {
                    _this.attendees = eventDateAttendeesProviderResult;
                    _this.filterAttendees("");
                }
            }, function (err) {
                loader.dismiss();
                _this.globalFunctions.showErrorAlert();
            });
        });
    }
    EventDateAttendeesPage.prototype.filterAttendees = function (searchTerm) {
        this.filteredAttendeesList = this.attendees.filter(function (attendee) {
            return attendee.attendeeName.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1;
        });
    };
    EventDateAttendeesPage.prototype.onSearchInput = function () {
        this.searching = true;
    };
    EventDateAttendeesPage.prototype.grantAccess = function (ticketReference) {
        var _this = this;
        var loadingDialogTitle;
        this.translate.get('Loading ...').subscribe(function (value) {
            loadingDialogTitle = value;
        });
        var loader = this.loading.create({
            content: loadingDialogTitle,
        });
        loader.present().then(function () {
            _this.grantAccessProvider.scanTicket(_this.eventDate.eventDateReference, ticketReference).subscribe(function (grantAccessProviderResult) {
                loader.dismiss();
                if (grantAccessProviderResult["type"] == "error") {
                    _this.globalFunctions.showErrorAlert(grantAccessProviderResult["message"]);
                }
                else {
                    var accessGrantedAlertTitle_1;
                    var accessGrantedButtonText_1;
                    _this.translate.get('Access granted').subscribe(function (value) {
                        accessGrantedAlertTitle_1 = value;
                    });
                    _this.translate.get('Next').subscribe(function (value) {
                        accessGrantedButtonText_1 = value;
                    });
                    var alert_1 = _this.alertCtrl.create({
                        title: accessGrantedAlertTitle_1,
                        cssClass: 'alert-success',
                        enableBackdropDismiss: false,
                        subTitle: ' ',
                        buttons: [accessGrantedButtonText_1]
                    });
                    alert_1.present();
                }
                for (var i = 0; i < _this.attendees.length; i++) {
                    if (_this.attendees[i].ticketReference === ticketReference) {
                        _this.attendees[i].isTicketScanned = true;
                        return;
                    }
                }
            }, function (err) {
                loader.dismiss();
                _this.globalFunctions.showErrorAlert();
            });
        });
    };
    EventDateAttendeesPage.prototype.ionViewDidLoad = function () { };
    EventDateAttendeesPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-event-date-attendees',template:/*ion-inline-start:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/event-date-attendees/event-date-attendees.html"*/'<ion-header>\n  <ion-navbar color="primary">\n    <ion-title>{{ "Attendees" | translate }}</ion-title>\n  </ion-navbar>\n  <ion-searchbar\n  padding color="dark"\n  [formControl]="searchControl"\n  (ionChange)="onSearchInput()"\n  placeholder="{{ \'Search\' | translate }}"\n></ion-searchbar>\n</ion-header>\n\n<ion-content padding>\n\n  <div *ngIf="searching" class="spinner-container">\n    <ion-spinner></ion-spinner>\n  </div>\n  <ion-list>\n    <ion-item *ngFor="let attendee of filteredAttendeesList">\n      <ion-label>\n        <p>{{ attendee.attendeeName }}</p>\n        <p class="text-sm">#{{ attendee.ticketReference }}</p>\n      </ion-label>\n      <ion-checkbox item-right (ionChange)="grantAccess(attendee.ticketReference);" [disabled]="attendee.isTicketScanned == true" [checked]="attendee.isTicketScanned == true"></ion-checkbox>\n      \n    </ion-item>\n  </ion-list>\n</ion-content>\n'/*ion-inline-end:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/event-date-attendees/event-date-attendees.html"*/,
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */],
            __WEBPACK_IMPORTED_MODULE_2__ngx_translate_core__["c" /* TranslateService */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["h" /* LoadingController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["a" /* AlertController */],
            __WEBPACK_IMPORTED_MODULE_3__providers_event_date_attendees_event_date_attendees__["a" /* EventDateAttendeesProvider */],
            __WEBPACK_IMPORTED_MODULE_5__providers_grant_access_grant_access__["a" /* GrantAccessProvider */],
            __WEBPACK_IMPORTED_MODULE_4__providers_global_functions_global_functions__["a" /* GlobalFunctionsProvider */]])
    ], EventDateAttendeesPage);
    return EventDateAttendeesPage;
}());

//# sourceMappingURL=event-date-attendees.js.map

/***/ }),

/***/ 132:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return GrantAccessProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_common_http__ = __webpack_require__(79);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__parameters_parameters__ = __webpack_require__(60);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__global_functions_global_functions__ = __webpack_require__(31);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};




var GrantAccessProvider = /** @class */ (function () {
    function GrantAccessProvider(http, parameters, globalFunctions) {
        this.http = http;
        this.parameters = parameters;
        this.globalFunctions = globalFunctions;
    }
    GrantAccessProvider.prototype.scanTicket = function (eventDateReference, ticketReference) {
        this.url = this.parameters.getWebsiteRootUrl() + '/' + this.globalFunctions.getCurrentLang() + '/' + this.parameters.getGrantAccessUrl();
        this.url = this.url.replace("{eventDateReference}", eventDateReference);
        this.url = this.url.replace("{ticketReference}", ticketReference);
        var headers = new __WEBPACK_IMPORTED_MODULE_0__angular_common_http__["c" /* HttpHeaders */]({
            'Content-Type': 'application/json',
            'X-AUTH-TOKEN': this.globalFunctions.getApiKey(),
        });
        return this.http.get(this.url, { headers: headers });
    };
    GrantAccessProvider = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_1__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_0__angular_common_http__["a" /* HttpClient */], __WEBPACK_IMPORTED_MODULE_2__parameters_parameters__["a" /* ParametersProvider */], __WEBPACK_IMPORTED_MODULE_3__global_functions_global_functions__["a" /* GlobalFunctionsProvider */]])
    ], GrantAccessProvider);
    return GrantAccessProvider;
}());

//# sourceMappingURL=grant-access.js.map

/***/ }),

/***/ 140:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return EventDateDetailsPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_global_functions_global_functions__ = __webpack_require__(31);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__event_date_attendees_event_date_attendees__ = __webpack_require__(123);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__scanning_scanning__ = __webpack_require__(141);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};





var EventDateDetailsPage = /** @class */ (function () {
    function EventDateDetailsPage(navCtrl, navParams, globalFunctionsProvider) {
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.globalFunctionsProvider = globalFunctionsProvider;
        this.eventDate = navParams.get("eventDate");
    }
    EventDateDetailsPage.prototype.ionViewDidLoad = function () { };
    EventDateDetailsPage.prototype.eventDateAttendees = function (eventDate) {
        this.navCtrl.push(__WEBPACK_IMPORTED_MODULE_3__event_date_attendees_event_date_attendees__["a" /* EventDateAttendeesPage */], { "eventDate": eventDate });
    };
    EventDateDetailsPage.prototype.scanQrCodes = function (eventDate) {
        this.navCtrl.push(__WEBPACK_IMPORTED_MODULE_4__scanning_scanning__["a" /* ScanningPage */], { "eventDate": eventDate });
    };
    EventDateDetailsPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-event-date-details',template:/*ion-inline-start:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/event-date-details/event-date-details.html"*/'<ion-header>\n\n  <ion-navbar color="primary">\n    <ion-title>\n      <span ion-text>{{ "Event details" | translate }}</span>\n    </ion-title>\n  </ion-navbar>\n\n</ion-header>\n\n<ion-content class="common-bg">\n\n  <ion-slides class="to-top" pager>\n    <ion-slide>\n      <img src="{{ eventDate.eventImage }}" alt="">\n    </ion-slide>\n  </ion-slides>\n\n  <ion-grid class="border-bottom dark-bg">\n    <ion-row>\n      <ion-col text-center>\n        <div>\n          <h4 ion-text color="light">{{ eventDate.eventName }}</h4>\n        </div>\n      </ion-col>\n    </ion-row>\n  </ion-grid>\n\n  <div class="border-bottom" padding>\n    <ul class="highlight">\n      <li margin-top>\n        <h6 ion-text><ion-icon name="time"></ion-icon> {{ eventDate.eventDate }}</h6>\n      </li>\n      <li margin-top>\n        <h6 ion-text><ion-icon name="map"></ion-icon> {{ eventDate.eventVenue }}</h6>\n      </li>\n    </ul>\n  </div>\n\n  <ng-template [ngIf]="globalFunctionsProvider.getShowEventDateStats() == true">\n    <div class="card round" margin>\n      <div padding>\n        <h6 text-center>{{ "Total ticket sales" | translate }}</h6>\n        <ion-grid>\n          <ion-row>\n            <ion-col col-6 offset-3>\n              <circle-progress [percent]="eventDate.totalSalesPercentage" [radius]="100" [outerStrokeWidth]="8"\n                [innerStrokeWidth]="4" [outerStrokeColor]="\'#f67611\'" [innerStrokeColor]="\'#eee\'" [animation]="true"\n                [animationDuration]="300" [subtitle]="eventDate.totalSales + \' / \' + eventDate.totalQuantity"\n                [subtitleColor]="\'#333\'" [subtitleFontSize]="12" [responsive]="true"></circle-progress>\n            </ion-col>\n          </ion-row>\n        </ion-grid>\n      </div>\n    </div>\n\n    <div class="card round marginT-3 border-bottom" margin>\n      <div padding>\n        <h6 text-center>{{ "Attendance" | translate }}</h6>\n        <ion-grid>\n          <ion-row>\n            <ion-col col-6 offset-3>\n              <circle-progress [percent]="eventDate.totalCheckInPercentage" [radius]="100" [outerStrokeWidth]="8"\n                [innerStrokeWidth]="4" [outerStrokeColor]="\'#f67611\'" [innerStrokeColor]="\'#eee\'" [animation]="true"\n                [animationDuration]="300" [subtitle]="eventDate.totalCheckIns + \' / \' + eventDate.totalSales"\n                [subtitleColor]="\'#333\'" [subtitleFontSize]="12" [responsive]="true"></circle-progress>\n            </ion-col>\n          </ion-row>\n        </ion-grid>\n      </div>\n    </div>\n  </ng-template>\n\n  <div padding>\n    <button ion-button icon-start block color="dark" margin-top size="large" tappable (click)="scanQrCodes(eventDate)">\n      <ion-icon name="qr-scanner"></ion-icon>\n      {{ "Scan tickets" | translate }}\n    </button>\n\n    <ng-template [ngIf]="globalFunctionsProvider.getAllowTapToCheckIn() == true">\n      <button ion-button icon-start block color="dark" margin-top size="large" tappable (click)="eventDateAttendees(eventDate)">\n        <ion-icon name="list-box"></ion-icon>\n        {{ "Tap to check attendees in" | translate }}\n      </button>\n    </ng-template>\n  </div>\n\n</ion-content>'/*ion-inline-end:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/event-date-details/event-date-details.html"*/,
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */],
            __WEBPACK_IMPORTED_MODULE_2__providers_global_functions_global_functions__["a" /* GlobalFunctionsProvider */]])
    ], EventDateDetailsPage);
    return EventDateDetailsPage;
}());

//# sourceMappingURL=event-date-details.js.map

/***/ }),

/***/ 141:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ScanningPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__ionic_native_qr_scanner__ = __webpack_require__(304);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ionic_native_native_audio__ = __webpack_require__(308);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_grant_access_grant_access__ = __webpack_require__(132);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_global_functions_global_functions__ = __webpack_require__(31);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__ngx_translate_core__ = __webpack_require__(27);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};







var ScanningPage = /** @class */ (function () {
    function ScanningPage(navCtrl, navParams, qrScanner, alertCtrl, loading, grantAccessProvider, globalFunctions, translate, nativeAudio) {
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.qrScanner = qrScanner;
        this.alertCtrl = alertCtrl;
        this.loading = loading;
        this.grantAccessProvider = grantAccessProvider;
        this.globalFunctions = globalFunctions;
        this.translate = translate;
        this.nativeAudio = nativeAudio;
        this.eventDate = navParams.get('eventDate');
    }
    ScanningPage.prototype.ionViewDidLoad = function () {
        this.scan();
        this.usedCamera = "back";
        this.lightEnabled = false;
        this.nativeAudio.preloadComplex('successSound', 'assets/audio/success.mp3', 1, 1, 0).then();
        this.nativeAudio.preloadComplex('errorSound', 'assets/audio/failure.mp3', 1, 1, 0).then();
    };
    ScanningPage.prototype.ionViewWillLeave = function () {
        this.qrScanner.destroy();
    };
    ScanningPage.prototype.toggleLight = function () {
        if (this.lightEnabled == false) {
            this.qrScanner.enableLight();
            this.lightEnabled = true;
        }
        else {
            this.qrScanner.disableLight();
            this.lightEnabled = false;
        }
    };
    ScanningPage.prototype.switchCamera = function () {
        if (this.usedCamera == "back") {
            this.qrScanner.useFrontCamera();
            this.usedCamera = "front";
        }
        else {
            this.qrScanner.useBackCamera();
            this.usedCamera = "back";
        }
    };
    ScanningPage.prototype.scan = function () {
        var _this = this;
        this.qrScanner.prepare().then(function (status) {
            if (status.authorized) {
                var scanSub_1 = _this.qrScanner.scan().subscribe(function (ticketReference) {
                    _this.grantAccess(ticketReference);
                    _this.qrScanner.hide();
                    scanSub_1.unsubscribe();
                    _this.qrScanner.pausePreview();
                });
                _this.qrScanner.show();
            }
            else {
                var cameraPermissionNotGranted_1;
                _this.translate.get('The camera permission was not granted').subscribe(function (value) {
                    cameraPermissionNotGranted_1 = value;
                });
                _this.globalFunctions.showErrorAlert(cameraPermissionNotGranted_1);
            }
        })
            .catch(function (e) {
            _this.globalFunctions.showErrorAlert(e);
        });
    };
    ScanningPage.prototype.grantAccess = function (ticketReference) {
        var _this = this;
        var loadingDialogTitle;
        this.translate.get('Loading ...').subscribe(function (value) {
            loadingDialogTitle = value;
        });
        var loader = this.loading.create({
            content: loadingDialogTitle,
        });
        loader.present().then(function () {
            _this.grantAccessProvider.scanTicket(_this.eventDate.eventDateReference, ticketReference).subscribe(function (grantAccessProviderResult) {
                loader.dismiss();
                if (grantAccessProviderResult["type"] == "error") {
                    _this.nativeAudio.play('errorSound').then();
                    var accessNotGrantedAlertTitle_1;
                    var accessNotGrantedButtonText_1;
                    _this.translate.get('Access not granted').subscribe(function (value) {
                        accessNotGrantedAlertTitle_1 = value;
                    });
                    _this.translate.get('Next').subscribe(function (value) {
                        accessNotGrantedButtonText_1 = value;
                    });
                    var alert_1 = _this.alertCtrl.create({
                        title: accessNotGrantedAlertTitle_1,
                        cssClass: 'alert-danger',
                        enableBackdropDismiss: false,
                        subTitle: grantAccessProviderResult["message"],
                        buttons: [
                            {
                                text: accessNotGrantedButtonText_1,
                                handler: function () {
                                    _this.scan();
                                }
                            }
                        ]
                    });
                    alert_1.present();
                }
                else {
                    _this.nativeAudio.play('successSound').then();
                    var accessGrantedAlertTitle_1;
                    var accessGrantedButtonText_1;
                    _this.translate.get('Access granted').subscribe(function (value) {
                        accessGrantedAlertTitle_1 = value;
                    });
                    _this.translate.get('Next').subscribe(function (value) {
                        accessGrantedButtonText_1 = value;
                    });
                    var alert_2 = _this.alertCtrl.create({
                        title: accessGrantedAlertTitle_1,
                        cssClass: 'alert-success',
                        enableBackdropDismiss: false,
                        subTitle: ' ',
                        buttons: [
                            {
                                text: accessGrantedButtonText_1,
                                handler: function () {
                                    _this.scan();
                                }
                            }
                        ]
                    });
                    alert_2.present();
                }
            }, function (err) {
                loader.dismiss();
                var grantAccessErrorAlertTitle;
                var grantAccessErrorButtonText;
                var grantAccessErrorSubtitleText;
                _this.translate.get('Error').subscribe(function (value) {
                    grantAccessErrorAlertTitle = value;
                });
                _this.translate.get('Next').subscribe(function (value) {
                    grantAccessErrorButtonText = value;
                });
                _this.translate.get('Next').subscribe(function (value) {
                    grantAccessErrorSubtitleText = value;
                });
                var alert = _this.alertCtrl.create({
                    title: grantAccessErrorAlertTitle,
                    cssClass: 'alert-danger',
                    enableBackdropDismiss: false,
                    subTitle: grantAccessErrorSubtitleText,
                    buttons: [
                        {
                            text: grantAccessErrorButtonText,
                            handler: function () {
                                _this.scan();
                            }
                        }
                    ]
                });
                alert.present();
            });
        });
    };
    ScanningPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-scanning',template:/*ion-inline-start:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/scanning/scanning.html"*/'<ion-header>\n\n  <ion-navbar color="primary">\n    <ion-title>{{ "Scan the QR Code" | translate }}</ion-title>\n  </ion-navbar>\n\n</ion-header>\n\n<ion-content padding class="vertical-align-content">\n\n  <ion-img width="200" height="200" src="assets/imgs/scanning.png" style="background: transparent !important; margin: 0 auto;"></ion-img>\n\n  <ion-fab left bottom edge>\n    <button ion-fab (click)="switchCamera()" margin-bottom><ion-icon name="reverse-camera"></ion-icon></button>\n  </ion-fab>\n\n  <ion-fab right bottom edge>\n    <button ion-fab (click)="toggleLight()" margin-bottom><ion-icon name="flash"></ion-icon></button>\n  </ion-fab>\n\n</ion-content>\n'/*ion-inline-end:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/scanning/scanning.html"*/,
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */],
            __WEBPACK_IMPORTED_MODULE_2__ionic_native_qr_scanner__["a" /* QRScanner */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["a" /* AlertController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["h" /* LoadingController */],
            __WEBPACK_IMPORTED_MODULE_4__providers_grant_access_grant_access__["a" /* GrantAccessProvider */],
            __WEBPACK_IMPORTED_MODULE_5__providers_global_functions_global_functions__["a" /* GlobalFunctionsProvider */],
            __WEBPACK_IMPORTED_MODULE_6__ngx_translate_core__["c" /* TranslateService */],
            __WEBPACK_IMPORTED_MODULE_3__ionic_native_native_audio__["a" /* NativeAudio */]])
    ], ScanningPage);
    return ScanningPage;
}());

//# sourceMappingURL=scanning.js.map

/***/ }),

/***/ 143:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return LoginPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_parameters_parameters__ = __webpack_require__(60);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_global_functions_global_functions__ = __webpack_require__(31);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_login_login__ = __webpack_require__(320);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__ionic_storage__ = __webpack_require__(80);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__ngx_translate_core__ = __webpack_require__(27);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__event_dates_event_dates__ = __webpack_require__(89);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};








var LoginPage = /** @class */ (function () {
    function LoginPage(platform, navCtrl, navParams, alertCtrl, parametersProvider, globalFunctions, loginProvider, storage, translate, loading, events) {
        var _this = this;
        this.platform = platform;
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.alertCtrl = alertCtrl;
        this.parametersProvider = parametersProvider;
        this.globalFunctions = globalFunctions;
        this.loginProvider = loginProvider;
        this.storage = storage;
        this.translate = translate;
        this.loading = loading;
        this.events = events;
        storage.ready().then(function () {
            storage.get('language').then(function (language) {
                if (language == "" || language == null) {
                    translate.use("en");
                    _this.language = "en";
                    platform.setDir("ltr", true);
                }
                else {
                    translate.use(language);
                    _this.language = language;
                    if (language == "ar") {
                        platform.setDir("rtl", true);
                    }
                    else {
                        platform.setDir("ltr", true);
                    }
                }
            });
        });
    }
    LoginPage.prototype.ionViewDidLoad = function () {
        this.languages = this.parametersProvider.getLanguages();
        this.languagesForLoop = Object.keys(this.parametersProvider.getLanguages());
    };
    LoginPage.prototype.onLanguageChange = function ($event) {
        this.storage.set('language', this.language);
        this.globalFunctions.setCurrentLang();
        this.navCtrl.setRoot(this.navCtrl.getActive().component);
    };
    LoginPage.prototype.login = function () {
        var _this = this;
        var loginAlertTitle;
        var loginAlertMessage;
        var loginAlertButtonText;
        var loadingDialogTitle;
        this.translate.get('Wrong credentials').subscribe(function (value) {
            loginAlertTitle = value;
        });
        this.translate.get('Enter the username and the password of the scanner account').subscribe(function (value) {
            loginAlertMessage = value;
        });
        this.translate.get('Loading ...').subscribe(function (value) {
            loadingDialogTitle = value;
        });
        this.translate.get('Ok').subscribe(function (value) {
            loginAlertButtonText = value;
        });
        if (!this.username || !this.password) {
            var alert_1 = this.alertCtrl.create({
                title: loginAlertTitle,
                cssClass: 'alert-danger',
                enableBackdropDismiss: false,
                subTitle: loginAlertMessage,
                buttons: [loginAlertButtonText]
            });
            alert_1.present();
        }
        else {
            var loader_1 = this.loading.create({
                content: loadingDialogTitle,
            });
            loader_1.present().then(function () {
                _this.loginProvider.authenticate(_this.username, _this.password).subscribe(function (loginProviderResult) {
                    loader_1.dismiss();
                    if (loginProviderResult["type"] == "error") {
                        _this.globalFunctions.showErrorAlert(loginProviderResult["message"]);
                    }
                    else {
                        _this.storage.set("apiKey", loginProviderResult["apiKey"]);
                        _this.storage.set("scannerName", loginProviderResult["scannerName"]);
                        _this.storage.set("username", loginProviderResult["username"]);
                        _this.storage.set("organizerName", loginProviderResult["organizerName"]);
                        _this.storage.set("organizerLogo", loginProviderResult["organizerLogo"]);
                        _this.storage.set("showEventDateStats", loginProviderResult["showEventDateStats"]);
                        _this.storage.set("allowTapToCheckIn", loginProviderResult["allowTapToCheckIn"]);
                        _this.storage.set("eventDatesArray", JSON.stringify(loginProviderResult["eventDatesArray"]));
                        _this.events.publish("SCANNER_INFORMATION_RECEIVED");
                        _this.navCtrl.setRoot(__WEBPACK_IMPORTED_MODULE_7__event_dates_event_dates__["a" /* EventDatesPage */]);
                    }
                }, function (err) {
                    loader_1.dismiss();
                    _this.globalFunctions.showErrorAlert();
                });
            });
        }
    };
    LoginPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-login',template:/*ion-inline-start:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/login/login.html"*/'<ion-content padding class="animated fadeIn login auth-page">\n    <div class="login-content">\n\n        <!-- Logo -->\n        <div padding-horizontal text-center class="animated fadeInDown">\n            <div class="logo"></div>\n            <h6 ion-text class="text-primary">\n                {{ "Sign in with a scanner account to check attendees in"|translate }}\n            </h6>\n        </div>\n\n        <!-- Login form -->\n        <form class="list-form">\n            <ion-item>\n                <ion-label floating>\n                    <ion-icon name="person" item-start class="text-primary"></ion-icon>\n                    {{ "Username"|translate }}\n                </ion-label>\n                <ion-input [(ngModel)]="username" name="username" type="text"></ion-input>\n            </ion-item>\n\n            <ion-item>\n                <ion-label floating>\n                    <ion-icon name="lock" item-start class="text-primary"></ion-icon>\n                    {{ "Password"|translate }}\n                </ion-label>\n                <ion-input [(ngModel)]="password" name="password" type="password"></ion-input>\n            </ion-item>\n\n            <button class="marginT-3" ion-button icon-start block color="dark" size="large" tappable (click)="login()">\n                <ion-icon name="log-in"></ion-icon>\n                {{ "SIGN IN"|translate }}\n            </button>\n        </form>\n\n        <ion-item class="marginT-3">\n            <ion-label>{{ "Change language"|translate }}</ion-label>\n            <ion-select [(ngModel)]="language" name="language" (ionChange)="onLanguageChange($event)" okText="{{ \'Ok\'|translate }}" cancelText="{{ \'Cancel\'|translate }}">\n                <ion-option *ngFor="let key of languagesForLoop" value="{{ key }}" [selected]="key == language">{{ languages[key] }}</ion-option>\n            </ion-select>\n        </ion-item>\n\n    </div>\n</ion-content>'/*ion-inline-end:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/login/login.html"*/,
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["l" /* Platform */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["a" /* AlertController */],
            __WEBPACK_IMPORTED_MODULE_2__providers_parameters_parameters__["a" /* ParametersProvider */],
            __WEBPACK_IMPORTED_MODULE_3__providers_global_functions_global_functions__["a" /* GlobalFunctionsProvider */],
            __WEBPACK_IMPORTED_MODULE_4__providers_login_login__["a" /* LoginProvider */],
            __WEBPACK_IMPORTED_MODULE_5__ionic_storage__["b" /* Storage */],
            __WEBPACK_IMPORTED_MODULE_6__ngx_translate_core__["c" /* TranslateService */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["h" /* LoadingController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["c" /* Events */]])
    ], LoginPage);
    return LoginPage;
}());

//# sourceMappingURL=login.js.map

/***/ }),

/***/ 174:
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncatched exception popping up in devtools
	return Promise.resolve().then(function() {
		throw new Error("Cannot find module '" + req + "'.");
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 174;

/***/ }),

/***/ 218:
/***/ (function(module, exports, __webpack_require__) {

var map = {
	"../pages/event-date-attendees/event-date-attendees.module": [
		219
	],
	"../pages/event-date-details/event-date-details.module": [
		303
	],
	"../pages/event-dates/event-dates.module": [
		318
	],
	"../pages/login/login.module": [
		319
	],
	"../pages/scanning/scanning.module": [
		321
	]
};
function webpackAsyncContext(req) {
	var ids = map[req];
	if(!ids)
		return Promise.reject(new Error("Cannot find module '" + req + "'."));
	return Promise.all(ids.slice(1).map(__webpack_require__.e)).then(function() {
		return __webpack_require__(ids[0]);
	});
};
webpackAsyncContext.keys = function webpackAsyncContextKeys() {
	return Object.keys(map);
};
webpackAsyncContext.id = 218;
module.exports = webpackAsyncContext;

/***/ }),

/***/ 219:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EventDateAttendeesPageModule", function() { return EventDateAttendeesPageModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__event_date_attendees__ = __webpack_require__(123);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__angular_forms__ = __webpack_require__(22);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__ngx_translate_core__ = __webpack_require__(27);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};





var EventDateAttendeesPageModule = /** @class */ (function () {
    function EventDateAttendeesPageModule() {
    }
    EventDateAttendeesPageModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_2__event_date_attendees__["a" /* EventDateAttendeesPage */],
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* IonicPageModule */].forChild(__WEBPACK_IMPORTED_MODULE_2__event_date_attendees__["a" /* EventDateAttendeesPage */]),
                __WEBPACK_IMPORTED_MODULE_3__angular_forms__["e" /* ReactiveFormsModule */],
                __WEBPACK_IMPORTED_MODULE_4__ngx_translate_core__["b" /* TranslateModule */]
            ],
        })
    ], EventDateAttendeesPageModule);
    return EventDateAttendeesPageModule;
}());

//# sourceMappingURL=event-date-attendees.module.js.map

/***/ }),

/***/ 220:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return EventDateAttendeesProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_common_http__ = __webpack_require__(79);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__parameters_parameters__ = __webpack_require__(60);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__global_functions_global_functions__ = __webpack_require__(31);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};




var EventDateAttendeesProvider = /** @class */ (function () {
    function EventDateAttendeesProvider(http, parameters, globalFunctions) {
        this.http = http;
        this.parameters = parameters;
        this.globalFunctions = globalFunctions;
    }
    EventDateAttendeesProvider.prototype.getAttendees = function (eventDateReference) {
        this.url = this.parameters.getWebsiteRootUrl() + '/' + this.globalFunctions.getCurrentLang() + '/' + this.parameters.getEventDateAttendeesUrl();
        this.url = this.url.replace("{eventDateReference}", eventDateReference);
        var headers = new __WEBPACK_IMPORTED_MODULE_0__angular_common_http__["c" /* HttpHeaders */]({
            'Content-Type': 'application/json',
            'X-AUTH-TOKEN': this.globalFunctions.getApiKey(),
        });
        return this.http.get(this.url, { headers: headers });
    };
    EventDateAttendeesProvider = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_1__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_0__angular_common_http__["a" /* HttpClient */], __WEBPACK_IMPORTED_MODULE_2__parameters_parameters__["a" /* ParametersProvider */], __WEBPACK_IMPORTED_MODULE_3__global_functions_global_functions__["a" /* GlobalFunctionsProvider */]])
    ], EventDateAttendeesProvider);
    return EventDateAttendeesProvider;
}());

//# sourceMappingURL=event-date-attendees.js.map

/***/ }),

/***/ 303:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EventDateDetailsPageModule", function() { return EventDateDetailsPageModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__event_date_details__ = __webpack_require__(140);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ngx_translate_core__ = __webpack_require__(27);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng_circle_progress__ = __webpack_require__(309);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};





var EventDateDetailsPageModule = /** @class */ (function () {
    function EventDateDetailsPageModule() {
    }
    EventDateDetailsPageModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_2__event_date_details__["a" /* EventDateDetailsPage */],
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* IonicPageModule */].forChild(__WEBPACK_IMPORTED_MODULE_2__event_date_details__["a" /* EventDateDetailsPage */]),
                __WEBPACK_IMPORTED_MODULE_3__ngx_translate_core__["b" /* TranslateModule */],
                __WEBPACK_IMPORTED_MODULE_4_ng_circle_progress__["a" /* NgCircleProgressModule */]
            ],
        })
    ], EventDateDetailsPageModule);
    return EventDateDetailsPageModule;
}());

//# sourceMappingURL=event-date-details.module.js.map

/***/ }),

/***/ 31:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return GlobalFunctionsProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__ionic_storage__ = __webpack_require__(80);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__ngx_translate_core__ = __webpack_require__(27);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_ionic_angular__ = __webpack_require__(21);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = y[op[0] & 2 ? "return" : op[0] ? "throw" : "next"]) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [0, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};




/*
  Generated class for the GlobalFunctionsProvider provider.

  See https://angular.io/guide/dependency-injection for more info on providers
  and Angular DI.
*/
var GlobalFunctionsProvider = /** @class */ (function () {
    function GlobalFunctionsProvider(storage, translate, alertCtrl, events) {
        var _this = this;
        this.storage = storage;
        this.translate = translate;
        this.alertCtrl = alertCtrl;
        this.setCurrentLang();
        this.updateScannerInformation();
        events.subscribe('SCANNER_INFORMATION_RECEIVED', function (data) {
            _this.updateScannerInformation();
        });
    }
    GlobalFunctionsProvider.prototype.setCurrentLang = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                this.storage.ready().then(function () {
                    _this.storage.get('language').then(function (lang) {
                        if (lang) {
                            _this.currentLang = lang;
                        }
                        else {
                            _this.currentLang = _this.translate.getDefaultLang();
                        }
                    });
                });
                return [2 /*return*/];
            });
        });
    };
    GlobalFunctionsProvider.prototype.getCurrentLang = function () {
        return this.currentLang;
    };
    GlobalFunctionsProvider.prototype.getApiKey = function () {
        return this.apiKey;
    };
    GlobalFunctionsProvider.prototype.getScannerName = function () {
        return this.scannerName;
    };
    GlobalFunctionsProvider.prototype.getUsername = function () {
        return this.username;
    };
    GlobalFunctionsProvider.prototype.getOrganizerName = function () {
        return this.organizerName;
    };
    GlobalFunctionsProvider.prototype.getOrganizerLogo = function () {
        return this.organizerLogo;
    };
    GlobalFunctionsProvider.prototype.getShowEventDateStats = function () {
        return this.showEventDateStats;
    };
    GlobalFunctionsProvider.prototype.getAllowTapToCheckIn = function () {
        return this.allowTapToCheckIn;
    };
    GlobalFunctionsProvider.prototype.getEventDatesArray = function () {
        return JSON.parse(this.eventDatesArray);
    };
    GlobalFunctionsProvider.prototype.showErrorAlert = function (errorAlertMessage) {
        if (errorAlertMessage === void 0) { errorAlertMessage = null; }
        var errorAlertTitle;
        var errorAlertButtonText;
        this.translate.get('Error').subscribe(function (value) {
            errorAlertTitle = value;
        });
        if (errorAlertMessage == null) {
            this.translate.get('An error occurred while processing your request').subscribe(function (value) {
                errorAlertMessage = value;
            });
        }
        this.translate.get('Ok').subscribe(function (value) {
            errorAlertButtonText = value;
        });
        var alert = this.alertCtrl.create({
            title: errorAlertTitle,
            cssClass: 'alert-danger',
            enableBackdropDismiss: false,
            subTitle: errorAlertMessage,
            buttons: [errorAlertButtonText]
        });
        alert.present();
    };
    GlobalFunctionsProvider.prototype.showAlert = function (title, message) {
        var alertButtonText;
        this.translate.get('Ok').subscribe(function (value) {
            alertButtonText = value;
        });
        var alert = this.alertCtrl.create({
            title: title,
            cssClass: 'alert-danger',
            enableBackdropDismiss: false,
            subTitle: message,
            buttons: [alertButtonText]
        });
        alert.present();
    };
    GlobalFunctionsProvider.prototype.updateScannerInformation = function () {
        var _this = this;
        this.storage.ready().then(function () {
            _this.storage.get('apiKey').then(function (apiKey) {
                _this.apiKey = apiKey;
            });
            _this.storage.get('scannerName').then(function (scannerName) {
                _this.scannerName = scannerName;
            });
            _this.storage.get('username').then(function (username) {
                _this.username = username;
            });
            _this.storage.get('organizerName').then(function (organizerName) {
                _this.organizerName = organizerName;
            });
            _this.storage.get('organizerLogo').then(function (organizerLogo) {
                _this.organizerLogo = organizerLogo;
            });
            _this.storage.get('showEventDateStats').then(function (showEventDateStats) {
                _this.showEventDateStats = showEventDateStats;
            });
            _this.storage.get('allowTapToCheckIn').then(function (allowTapToCheckIn) {
                _this.allowTapToCheckIn = allowTapToCheckIn;
            });
            _this.storage.get('eventDatesArray').then(function (eventDatesArray) {
                _this.eventDatesArray = eventDatesArray;
            });
        });
    };
    GlobalFunctionsProvider = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1__ionic_storage__["b" /* Storage */],
            __WEBPACK_IMPORTED_MODULE_2__ngx_translate_core__["c" /* TranslateService */],
            __WEBPACK_IMPORTED_MODULE_3_ionic_angular__["a" /* AlertController */],
            __WEBPACK_IMPORTED_MODULE_3_ionic_angular__["c" /* Events */]])
    ], GlobalFunctionsProvider);
    return GlobalFunctionsProvider;
}());

//# sourceMappingURL=global-functions.js.map

/***/ }),

/***/ 318:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EventsPageModule", function() { return EventsPageModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__event_dates__ = __webpack_require__(89);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ngx_translate_core__ = __webpack_require__(27);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};




var EventsPageModule = /** @class */ (function () {
    function EventsPageModule() {
    }
    EventsPageModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_2__event_dates__["a" /* EventDatesPage */],
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* IonicPageModule */].forChild(__WEBPACK_IMPORTED_MODULE_2__event_dates__["a" /* EventDatesPage */]),
                __WEBPACK_IMPORTED_MODULE_3__ngx_translate_core__["b" /* TranslateModule */]
            ],
        })
    ], EventsPageModule);
    return EventsPageModule;
}());

//# sourceMappingURL=event-dates.module.js.map

/***/ }),

/***/ 319:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LoginPageModule", function() { return LoginPageModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__login__ = __webpack_require__(143);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ngx_translate_core__ = __webpack_require__(27);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};




var LoginPageModule = /** @class */ (function () {
    function LoginPageModule() {
    }
    LoginPageModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_2__login__["a" /* LoginPage */],
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* IonicPageModule */].forChild(__WEBPACK_IMPORTED_MODULE_2__login__["a" /* LoginPage */]),
                __WEBPACK_IMPORTED_MODULE_3__ngx_translate_core__["b" /* TranslateModule */]
            ],
        })
    ], LoginPageModule);
    return LoginPageModule;
}());

//# sourceMappingURL=login.module.js.map

/***/ }),

/***/ 320:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return LoginProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_common_http__ = __webpack_require__(79);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__parameters_parameters__ = __webpack_require__(60);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__global_functions_global_functions__ = __webpack_require__(31);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};




var LoginProvider = /** @class */ (function () {
    function LoginProvider(http, parameters, globalFunctions) {
        this.http = http;
        this.parameters = parameters;
        this.globalFunctions = globalFunctions;
    }
    LoginProvider.prototype.authenticate = function (username, password) {
        this.url = this.parameters.getWebsiteRootUrl() + '/' + this.globalFunctions.getCurrentLang() + '/' + this.parameters.getLoginUrl();
        return this.http.get(this.url + "?username=" + username + "&password=" + password);
    };
    LoginProvider = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_1__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_0__angular_common_http__["a" /* HttpClient */], __WEBPACK_IMPORTED_MODULE_2__parameters_parameters__["a" /* ParametersProvider */], __WEBPACK_IMPORTED_MODULE_3__global_functions_global_functions__["a" /* GlobalFunctionsProvider */]])
    ], LoginProvider);
    return LoginProvider;
}());

//# sourceMappingURL=login.js.map

/***/ }),

/***/ 321:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ScanningPageModule", function() { return ScanningPageModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__scanning__ = __webpack_require__(141);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ngx_translate_core__ = __webpack_require__(27);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};




var ScanningPageModule = /** @class */ (function () {
    function ScanningPageModule() {
    }
    ScanningPageModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_2__scanning__["a" /* ScanningPage */],
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* IonicPageModule */].forChild(__WEBPACK_IMPORTED_MODULE_2__scanning__["a" /* ScanningPage */]),
                __WEBPACK_IMPORTED_MODULE_3__ngx_translate_core__["b" /* TranslateModule */]
            ],
        })
    ], ScanningPageModule);
    return ScanningPageModule;
}());

//# sourceMappingURL=scanning.module.js.map

/***/ }),

/***/ 363:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_platform_browser_dynamic__ = __webpack_require__(364);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__app_module__ = __webpack_require__(368);


Object(__WEBPACK_IMPORTED_MODULE_0__angular_platform_browser_dynamic__["a" /* platformBrowserDynamic */])().bootstrapModule(__WEBPACK_IMPORTED_MODULE_1__app_module__["a" /* AppModule */]);
//# sourceMappingURL=main.js.map

/***/ }),

/***/ 368:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* unused harmony export HttpLoaderFactory */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AppModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_platform_browser__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__ = __webpack_require__(361);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__ionic_native_status_bar__ = __webpack_require__(362);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__angular_common_http__ = __webpack_require__(79);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__ngx_translate_core__ = __webpack_require__(27);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__ngx_translate_http_loader__ = __webpack_require__(693);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__ionic_storage__ = __webpack_require__(80);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__app_component__ = __webpack_require__(695);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__pages_login_login__ = __webpack_require__(143);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__pages_login_login_module__ = __webpack_require__(319);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_12__pages_event_dates_event_dates__ = __webpack_require__(89);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_13__pages_event_dates_event_dates_module__ = __webpack_require__(318);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_14__pages_event_date_details_event_date_details__ = __webpack_require__(140);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_15__pages_event_date_details_event_date_details_module__ = __webpack_require__(303);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_16__pages_event_date_attendees_event_date_attendees__ = __webpack_require__(123);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_17__pages_event_date_attendees_event_date_attendees_module__ = __webpack_require__(219);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_18__providers_parameters_parameters__ = __webpack_require__(60);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_19__providers_login_login__ = __webpack_require__(320);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_20__providers_global_functions_global_functions__ = __webpack_require__(31);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_21_ng_circle_progress__ = __webpack_require__(309);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_22__providers_event_date_attendees_event_date_attendees__ = __webpack_require__(220);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_23__providers_grant_access_grant_access__ = __webpack_require__(132);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_24__ionic_native_native_audio__ = __webpack_require__(308);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_25__ionic_native_qr_scanner__ = __webpack_require__(304);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_26__ionic_native_android_permissions__ = __webpack_require__(696);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_27__pages_scanning_scanning__ = __webpack_require__(141);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_28__pages_scanning_scanning_module__ = __webpack_require__(321);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};





























function HttpLoaderFactory(http) {
    return new __WEBPACK_IMPORTED_MODULE_7__ngx_translate_http_loader__["a" /* TranslateHttpLoader */](http, './assets/i18n/', '.json');
}
var AppModule = /** @class */ (function () {
    function AppModule() {
    }
    AppModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_1__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_9__app_component__["a" /* MyApp */]
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_0__angular_platform_browser__["a" /* BrowserModule */],
                __WEBPACK_IMPORTED_MODULE_5__angular_common_http__["b" /* HttpClientModule */],
                __WEBPACK_IMPORTED_MODULE_2_ionic_angular__["f" /* IonicModule */].forRoot(__WEBPACK_IMPORTED_MODULE_9__app_component__["a" /* MyApp */], {}, {
                    links: [
                        { loadChildren: '../pages/event-date-attendees/event-date-attendees.module#EventDateAttendeesPageModule', name: 'EventDateAttendeesPage', segment: 'event-date-attendees', priority: 'low', defaultHistory: [] },
                        { loadChildren: '../pages/event-date-details/event-date-details.module#EventDateDetailsPageModule', name: 'EventDateDetailsPage', segment: 'event-date-details', priority: 'low', defaultHistory: [] },
                        { loadChildren: '../pages/event-dates/event-dates.module#EventsPageModule', name: 'EventDatesPage', segment: 'event-dates', priority: 'low', defaultHistory: [] },
                        { loadChildren: '../pages/login/login.module#LoginPageModule', name: 'LoginPage', segment: 'login', priority: 'low', defaultHistory: [] },
                        { loadChildren: '../pages/scanning/scanning.module#ScanningPageModule', name: 'ScanningPage', segment: 'scanning', priority: 'low', defaultHistory: [] }
                    ]
                }),
                __WEBPACK_IMPORTED_MODULE_8__ionic_storage__["a" /* IonicStorageModule */].forRoot(),
                __WEBPACK_IMPORTED_MODULE_6__ngx_translate_core__["b" /* TranslateModule */].forRoot({
                    loader: {
                        provide: __WEBPACK_IMPORTED_MODULE_6__ngx_translate_core__["a" /* TranslateLoader */],
                        useFactory: HttpLoaderFactory,
                        deps: [__WEBPACK_IMPORTED_MODULE_5__angular_common_http__["a" /* HttpClient */]]
                    }
                }),
                __WEBPACK_IMPORTED_MODULE_21_ng_circle_progress__["a" /* NgCircleProgressModule */].forRoot(),
                __WEBPACK_IMPORTED_MODULE_11__pages_login_login_module__["LoginPageModule"],
                __WEBPACK_IMPORTED_MODULE_17__pages_event_date_attendees_event_date_attendees_module__["EventDateAttendeesPageModule"],
                __WEBPACK_IMPORTED_MODULE_15__pages_event_date_details_event_date_details_module__["EventDateDetailsPageModule"],
                __WEBPACK_IMPORTED_MODULE_13__pages_event_dates_event_dates_module__["EventsPageModule"],
                __WEBPACK_IMPORTED_MODULE_28__pages_scanning_scanning_module__["ScanningPageModule"]
            ],
            bootstrap: [__WEBPACK_IMPORTED_MODULE_2_ionic_angular__["d" /* IonicApp */]],
            entryComponents: [
                __WEBPACK_IMPORTED_MODULE_9__app_component__["a" /* MyApp */],
                __WEBPACK_IMPORTED_MODULE_10__pages_login_login__["a" /* LoginPage */],
                __WEBPACK_IMPORTED_MODULE_12__pages_event_dates_event_dates__["a" /* EventDatesPage */],
                __WEBPACK_IMPORTED_MODULE_14__pages_event_date_details_event_date_details__["a" /* EventDateDetailsPage */],
                __WEBPACK_IMPORTED_MODULE_16__pages_event_date_attendees_event_date_attendees__["a" /* EventDateAttendeesPage */],
                __WEBPACK_IMPORTED_MODULE_27__pages_scanning_scanning__["a" /* ScanningPage */]
            ],
            providers: [
                __WEBPACK_IMPORTED_MODULE_4__ionic_native_status_bar__["a" /* StatusBar */],
                __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__["a" /* SplashScreen */],
                { provide: __WEBPACK_IMPORTED_MODULE_1__angular_core__["u" /* ErrorHandler */], useClass: __WEBPACK_IMPORTED_MODULE_2_ionic_angular__["e" /* IonicErrorHandler */] },
                __WEBPACK_IMPORTED_MODULE_18__providers_parameters_parameters__["a" /* ParametersProvider */],
                __WEBPACK_IMPORTED_MODULE_19__providers_login_login__["a" /* LoginProvider */],
                __WEBPACK_IMPORTED_MODULE_20__providers_global_functions_global_functions__["a" /* GlobalFunctionsProvider */],
                __WEBPACK_IMPORTED_MODULE_22__providers_event_date_attendees_event_date_attendees__["a" /* EventDateAttendeesProvider */],
                __WEBPACK_IMPORTED_MODULE_23__providers_grant_access_grant_access__["a" /* GrantAccessProvider */],
                __WEBPACK_IMPORTED_MODULE_24__ionic_native_native_audio__["a" /* NativeAudio */],
                __WEBPACK_IMPORTED_MODULE_25__ionic_native_qr_scanner__["a" /* QRScanner */],
                __WEBPACK_IMPORTED_MODULE_26__ionic_native_android_permissions__["a" /* AndroidPermissions */]
            ]
        })
    ], AppModule);
    return AppModule;
}());

//# sourceMappingURL=app.module.js.map

/***/ }),

/***/ 60:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ParametersProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};

/*
  Generated class for the ParametersProvider provider.

  See https://angular.io/guide/dependency-injection for more info on providers
  and Angular DI.
*/
var ParametersProvider = /** @class */ (function () {
    function ParametersProvider() {
        this.languages = {
            "en": "English",
            "fr": "Français",
            "ar": "عربي"
        };
        this.website_root_url = "https://eventic.mtrsolution.com";
        this.login_url = "api/login";
        this.event_date_attendees_url = "api/scanner/get-event-date-attendees/{eventDateReference}";
        this.grant_access_url = "api/scanner/event-date/{eventDateReference}/grant-access/{ticketReference}";
    }
    ParametersProvider.prototype.getLanguages = function () {
        return this.languages;
    };
    ParametersProvider.prototype.getWebsiteRootUrl = function () {
        return this.website_root_url;
    };
    ParametersProvider.prototype.getLoginUrl = function () {
        return this.login_url;
    };
    ParametersProvider.prototype.getEventDateAttendeesUrl = function () {
        return this.event_date_attendees_url;
    };
    ParametersProvider.prototype.getGrantAccessUrl = function () {
        return this.grant_access_url;
    };
    ParametersProvider = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [])
    ], ParametersProvider);
    return ParametersProvider;
}());

//# sourceMappingURL=parameters.js.map

/***/ }),

/***/ 695:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return MyApp; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__ionic_native_status_bar__ = __webpack_require__(362);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__ = __webpack_require__(361);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__ngx_translate_core__ = __webpack_require__(27);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__ionic_storage__ = __webpack_require__(80);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__pages_login_login__ = __webpack_require__(143);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__pages_event_dates_event_dates__ = __webpack_require__(89);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__providers_global_functions_global_functions__ = __webpack_require__(31);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};









var MyApp = /** @class */ (function () {
    function MyApp(platform, statusBar, splashScreen, translate, config, storage, globalFunctionsProvider) {
        this.storage = storage;
        this.globalFunctionsProvider = globalFunctionsProvider;
        this.rootPage = __WEBPACK_IMPORTED_MODULE_6__pages_login_login__["a" /* LoginPage */];
        var eventsMenuItemTitle;
        var logoutMenuItemTitle;
        translate.get('Events').subscribe(function (value) {
            eventsMenuItemTitle = value;
        });
        translate.get('Logout').subscribe(function (value) {
            logoutMenuItemTitle = value;
        });
        this.appMenuItems = [
            { title: eventsMenuItemTitle, component: __WEBPACK_IMPORTED_MODULE_7__pages_event_dates_event_dates__["a" /* EventDatesPage */], icon: 'calendar' },
            { title: logoutMenuItemTitle, component: __WEBPACK_IMPORTED_MODULE_6__pages_login_login__["a" /* LoginPage */], icon: 'log-out' }
        ];
        platform.ready().then(function () {
            translate.setDefaultLang('en');
            storage.ready().then(function () {
                storage.get('language').then(function (language) {
                    if (language == "" || language == null) {
                        translate.use("en");
                        platform.setDir("ltr", true);
                    }
                    else {
                        translate.use(language);
                        if (language == "ar") {
                            platform.setDir("rtl", true);
                        }
                        else {
                            platform.setDir("ltr", true);
                        }
                    }
                    translate.get('Back').subscribe(function (value) {
                        console.log(value);
                        config.set('ios', 'backButtonText', value);
                    });
                });
            });
            // Okay, so the platform is ready and our plugins are available.
            // Here you can do any higher level native things you might need.
            statusBar.styleDefault();
            statusBar.overlaysWebView(false);
            splashScreen.hide();
        });
    }
    MyApp.prototype.openPage = function (page) {
        // Reset the content nav to have just this page
        // we wouldn't want the back button to show in this scenario
        this.nav.setRoot(page.component);
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["_8" /* ViewChild */])(__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["i" /* Nav */]),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["i" /* Nav */])
    ], MyApp.prototype, "nav", void 0);
    MyApp = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({template:/*ion-inline-start:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/app/app.html"*/'<ion-menu side="left" id="authenticated" [content]="content">\n    <ion-header>\n      <ion-toolbar class="user-profile">\n  \n        <ion-grid>\n          <ion-row>\n            <ion-col col-4>\n                <div class="user-avatar" [ngStyle]="{\'background-image\':\'url(\'+globalFunctionsProvider.getOrganizerLogo()+\')\'}"></div>\n            </ion-col>\n            <ion-col col-8>\n              <h6 ion-text class="no-margin bold text-white">{{ globalFunctionsProvider.getScannerName() }}</h6>\n              <span ion-text color="light">{{ globalFunctionsProvider.getOrganizerName() }}</span>\n            </ion-col>\n          </ion-row>\n  \n        </ion-grid>\n  \n      </ion-toolbar>\n    </ion-header>\n  \n    <ion-content color="primary">\n  \n      <ion-list class="user-list">\n        <button ion-item menuClose class="text-1x" *ngFor="let menuItem of appMenuItems" (click)="openPage(menuItem)">\n          <ion-icon item-left [name]="menuItem.icon" color="primary"></ion-icon>\n          <span ion-text color="primary">{{menuItem.title | translate}}</span>\n        </button>\n      </ion-list>\n    </ion-content>\n  \n  </ion-menu>\n  \n  <ion-nav [root]="rootPage" #content swipeBackEnabled="false"></ion-nav>\n  \n'/*ion-inline-end:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/app/app.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["l" /* Platform */],
            __WEBPACK_IMPORTED_MODULE_2__ionic_native_status_bar__["a" /* StatusBar */],
            __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__["a" /* SplashScreen */],
            __WEBPACK_IMPORTED_MODULE_4__ngx_translate_core__["c" /* TranslateService */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["b" /* Config */],
            __WEBPACK_IMPORTED_MODULE_5__ionic_storage__["b" /* Storage */],
            __WEBPACK_IMPORTED_MODULE_8__providers_global_functions_global_functions__["a" /* GlobalFunctionsProvider */]])
    ], MyApp);
    return MyApp;
}());

//# sourceMappingURL=app.component.js.map

/***/ }),

/***/ 89:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return EventDatesPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_global_functions_global_functions__ = __webpack_require__(31);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__event_date_details_event_date_details__ = __webpack_require__(140);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};




var EventDatesPage = /** @class */ (function () {
    function EventDatesPage(navCtrl, navParams, globalFunctionsProvider, loading) {
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.globalFunctionsProvider = globalFunctionsProvider;
        this.loading = loading;
        this.eventDates = this.globalFunctionsProvider.getEventDatesArray();
    }
    EventDatesPage.prototype.ionViewDidLoad = function () { };
    EventDatesPage.prototype.eventDateDetails = function (eventDate) {
        this.navCtrl.push(__WEBPACK_IMPORTED_MODULE_3__event_date_details_event_date_details__["a" /* EventDateDetailsPage */], { "eventDate": eventDate });
    };
    EventDatesPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-event-dates',template:/*ion-inline-start:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/event-dates/event-dates.html"*/'<ion-header>\n  <ion-navbar color="primary">\n    <button ion-button menuToggle>\n      <ion-icon name="menu"></ion-icon>\n    </button>\n    <ion-title>\n      {{ "Events" | translate }}\n    </ion-title>\n  </ion-navbar>\n  <ion-toolbar padding color="dark">\n    <p ion-text no-margin class="text-white">\n      <strong>{{ eventDates && eventDates.length > 0 ? eventDates.length : "No" | translate }}</strong> {{ "events found" | translate }}\n    </p>\n  </ion-toolbar>\n</ion-header>\n\n\n\n<ion-content padding class="animated fadeIn common-bg event-dates">\n\n  <div class="event-date card" *ngFor="let eventDate of eventDates" tappable (click)="eventDateDetails(eventDate)" margin-bottom>\n    <div class="background border-bottom" [ngStyle]="{\'background-image\': \'url(\' + eventDate.eventImage + \')\'}">\n      <div class="background-filter rlt">\n        <div class="align-bottom" padding-left padding-right padding-bottom>\n          <h6 class="text-white" ion-text>{{ eventDate.eventName }}</h6>\n          <small class="text-white" ion-text>{{ eventDate.eventDate }}</small>\n        </div>\n      </div>\n    </div>\n    <div class="padding-sm primary-bg">\n      \n      <small ion-text class="text-white"><ion-icon name="map" margin-right></ion-icon> {{ eventDate.eventVenue }}</small>\n    </div>\n  </div>\n\n</ion-content>'/*ion-inline-end:"/home/faizan-khalid/Downloads/Final-Angular/Angular-ionic (3)/Angular-ionic/Eventic Scanner Mobile Application/src/pages/event-dates/event-dates.html"*/,
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* NavController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["k" /* NavParams */],
            __WEBPACK_IMPORTED_MODULE_2__providers_global_functions_global_functions__["a" /* GlobalFunctionsProvider */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["h" /* LoadingController */]])
    ], EventDatesPage);
    return EventDatesPage;
}());

//# sourceMappingURL=event-dates.js.map

/***/ })

},[363]);
//# sourceMappingURL=main.js.map