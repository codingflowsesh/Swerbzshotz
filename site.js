const ASSETS={"sport-1.webp":"assets/photos/s01-sport-1.webp","sport-2.webp":"assets/photos/s02-sport-2.webp","sport-4.webp":"assets/photos/s03-sport-4.webp","sport-6.webp":"assets/photos/s04-sport-6.webp","sport-7.webp":"assets/photos/s05-sport-7.webp","sport-8.webp":"assets/photos/s06-sport-8.webp","sport-9.webp":"assets/photos/s07-sport-9.webp","sport-11.webp":"assets/photos/s08-sport-11.webp","sport-12.webp":"assets/photos/s09-sport-12.webp","sport-15.webp":"assets/photos/s10-sport-15.webp","sport-19.webp":"assets/photos/s11-sport-19.webp","p01.webp":"assets/photos/p01-black-white-over-shoulder-portrait.webp","p02.webp":"assets/photos/p02-railway-fence-portrait.jpg","p03.webp":"assets/photos/p03-railway-platform-walking-portrait.jpg","p04.webp":"assets/photos/p04-beach-red-dress-rocks-portrait.webp","p05.webp":"assets/photos/p05-beach-red-dress-walking-portrait.webp","p14.webp":"assets/photos/p14-couple-beach-sunset-portrait.jpg","p15.webp":"assets/photos/p15-smoke-portrait-hoodie.webp","p06.webp":"assets/photos/p06-studio-portrait-woman-black-and-white.webp","p07.webp":"assets/photos/p07-studio-portrait-woman-color.jpg","p08.webp":"assets/photos/p08-studio-portrait-woman-full-body-black-and-white.webp","p09.webp":"assets/photos/p09-studio-portrait-woman-full-body-color.jpg","p10.webp":"assets/photos/p10-studio-portrait-woman-mirror-black-and-white.webp","p11.webp":"assets/photos/p11-studio-portrait-woman-smiling-headshot.jpg","p12.webp":"assets/photos/p12-studio-portrait-woman-white-top.jpg","p13.webp":"assets/photos/p13-studio-window-silhouette.webp","g01.webp":"assets/photos/g01-ucla-graduate-campus-portrait.jpg","g02.webp":"assets/photos/g02-ucla-graduate-campus-closeup.jpg","g03.webp":"assets/photos/g03-ucla-graduate-family-portrait.webp","g04.webp":"assets/photos/g04-ucla-graduate-arch-seated.webp","g05.webp":"assets/photos/g05-ucla-graduate-arch-standing.jpg","g06.webp":"assets/photos/g06-graduation-black-white-photo-strip.webp","g07.webp":"assets/photos/g07-ucla-graduate-campus-towers.jpg","g08.webp":"assets/photos/g08-ucla-graduate-fountain-seated.jpg","g09.webp":"assets/photos/g09-ucla-graduate-diploma-banner.jpg","g10.webp":"assets/photos/g10-ucla-graduate-fountain-standing.jpg","g11.webp":"assets/photos/g11-ucla-graduate-indoor-closeup.jpg","g12.webp":"assets/photos/g12-ucla-graduation-ceremony-closeup.jpg","g13.webp":"assets/photos/g13-ucla-graduation-ceremony-wide.jpg","g14.webp":"assets/photos/g14-ucla-graduation-processional.jpg","g15.webp":"assets/photos/g15-ucla-graduates-duo-portrait.webp","g16.webp":"assets/photos/g16-graduation-diploma-original.jpg","g17.webp":"assets/photos/g17-ucla-commencement-graduate-portrait.jpg","g18.webp":"assets/photos/g18-ucla-commencement-duo-portrait.webp","g19.webp":"assets/photos/g19-ucla-commencement-family-portrait.webp","e01.webp":"assets/photos/e01-wedding-bouquet-portrait.jpg","e02.webp":"assets/photos/e02-wedding-bride-reception-entrance.jpg","e03.webp":"assets/photos/e03-wedding-reception-dance.jpg","e04.webp":"assets/photos/e04-wedding-reception-dance-candid.webp","e05.webp":"assets/photos/e05-wedding-couple-reaction.webp","e06.webp":"assets/photos/e06-wedding-cake-display.jpg","e07.webp":"assets/photos/e07-wedding-couple-cake-table.webp","e08.webp":"assets/photos/e08-wedding-guest-portrait.jpg","e09.webp":"assets/photos/e09-wedding-toast-candid.webp","e10.webp":"assets/photos/e10-wedding-gift-opening.webp","e11.webp":"assets/photos/e11-wedding-guests-embrace.jpg","e12.webp":"assets/photos/e12-wedding-venue-archway.webp","e13.webp":"assets/photos/e13-quinceanera-family-floral-throne.webp","e14.webp":"assets/photos/e14-quinceanera-friends-night-portrait.webp","e15.webp":"assets/photos/e15-quinceanera-throne-portrait.webp","w01.webp":"assets/photos/w01-1000044614.jpg","w02.webp":"assets/photos/w02-1000044609.webp","w03.webp":"assets/photos/w03-1000044610.jpg","w04.webp":"assets/photos/w04-1000044612.jpg","w05.webp":"assets/photos/w05-1000044613.jpg","w06.webp":"assets/photos/w06-1000044618.webp","w07.webp":"assets/photos/w07-1000044619.webp","w08.webp":"assets/photos/w08-1000044620.jpg","w09.webp":"assets/photos/w09-1000044621.webp","w10.webp":"assets/photos/w10-1000044622.webp","w11.webp":"assets/photos/w11-1000044623.webp","w12.webp":"assets/photos/w12-1000044624.jpg","w13.webp":"assets/photos/w13-1000044625.webp","w15.webp":"assets/photos/w15-1000044635.jpg","w16.webp":"assets/photos/w16-1000044636.webp","nature-antelope.webp":"assets/photos/n01-nature-antelope.webp","nature-rhino-reflection.webp":"assets/photos/n02-nature-rhino-reflection.webp","nature-cheetah.webp":"assets/photos/n03-nature-cheetah.webp","nature-meerkat.webp":"assets/photos/n04-nature-meerkat.webp","nature-elephant.webp":"assets/photos/n05-nature-elephant.webp","nature-eagle-profile.webp":"assets/photos/n06-nature-eagle-profile.webp","nature-eagle-perched.webp":"assets/photos/n07-nature-eagle-perched.webp","nature-pigeons-carving.webp":"assets/photos/n08-nature-pigeons-carving.webp","nature-flamingo-flock.webp":"assets/photos/n09-nature-flamingo-flock.webp","nature-flamingo-portrait.webp":"assets/photos/n10-nature-flamingo-portrait.webp","nature-longtail-bird.webp":"assets/photos/n11-nature-longtail-bird.webp","nature-vulture.webp":"assets/photos/n12-nature-vulture.webp","d01.webp":"assets/photos/d01-pink-flower-closeup.jpg","d02.webp":"assets/photos/d02-wedding-flower-bloom.jpg","d03.webp":"assets/photos/d03-wedding-flower-macro.jpg","d04.webp":"assets/photos/d04-1000044633.jpg","d05.webp":"assets/photos/d05-flowering-hedge-maze.webp","d06.webp":"assets/photos/d06-1000044608.jpg","d07.webp":"assets/photos/d07-modern-garden-building.webp","d08.webp":"assets/photos/d08-leaf-water-droplet.webp","d09.webp":"assets/photos/d09-lakers-buss-championship-ring.webp","d10.webp":"assets/photos/d10-lakers-jerry-buss-ring.webp","d11.webp":"assets/photos/d11-us-quarter-coin.webp","l01.webp":"assets/photos/l01-ocean-sunset-beach-silhouettes.webp","l02.webp":"assets/photos/l02-ocean-sunset-flying-bird.webp","l03.webp":"assets/photos/l03-1000044569.webp","l04.webp":"assets/photos/l04-los-angeles-city-overlook.webp","l05.webp":"assets/photos/l05-coastal-estate-garden-aerial.webp","l06.webp":"assets/photos/l06-coastal-estate-ocean-aerial.webp","l07.webp":"assets/photos/l07-coastal-estate-top-down-aerial.webp","l08.webp":"assets/photos/l08-1000044627.jpg","l09.webp":"assets/photos/l09-1000044628.jpg","l10.webp":"assets/photos/l10-coastal-beach-city-view.webp","l11.webp":"assets/photos/l11-coastal-pier-aerial-banner.webp","l12.webp":"assets/photos/l12-ocean-waves-horizon.webp","x01.webp":"assets/photos/x01-moon-clouds-eclipse.jpg","x02.webp":"assets/photos/x02-moon-eclipse-closeup.jpg","x03.webp":"assets/photos/x03-blood-moon-eclipse.webp","logo.png":"assets/logo.png","grad3.webp":"assets/photos/g17-ucla-commencement-graduate-portrait.jpg","about-car.webp":"assets/photos/about-classic-chevrolet-side.jpg"};
const THUMBS={"sport-1":"assets/thumbs/s01-sport-1.webp","sport-2":"assets/thumbs/s02-sport-2.webp","sport-4":"assets/thumbs/s03-sport-4.webp","sport-6":"assets/thumbs/s04-sport-6.webp","sport-7":"assets/thumbs/s05-sport-7.webp","sport-8":"assets/thumbs/s06-sport-8.webp","sport-9":"assets/thumbs/s07-sport-9.webp","sport-11":"assets/thumbs/s08-sport-11.webp","sport-12":"assets/thumbs/s09-sport-12.webp","sport-15":"assets/thumbs/s10-sport-15.webp","sport-19":"assets/thumbs/s11-sport-19.webp","p01":"assets/thumbs/p01-black-white-over-shoulder-portrait.webp","p02":"assets/thumbs/p02-railway-fence-portrait.webp","p03":"assets/thumbs/p03-railway-platform-walking-portrait.webp","p04":"assets/thumbs/p04-beach-red-dress-rocks-portrait.webp","p05":"assets/thumbs/p05-beach-red-dress-walking-portrait.webp","p14":"assets/thumbs/p14-couple-beach-sunset-portrait.webp","p15":"assets/thumbs/p15-smoke-portrait-hoodie.webp","p06":"assets/thumbs/p06-studio-portrait-woman-black-and-white.webp","p07":"assets/thumbs/p07-studio-portrait-woman-color.webp","p08":"assets/thumbs/p08-studio-portrait-woman-full-body-black-and-white.webp","p09":"assets/thumbs/p09-studio-portrait-woman-full-body-color.webp","p10":"assets/thumbs/p10-studio-portrait-woman-mirror-black-and-white.webp","p11":"assets/thumbs/p11-studio-portrait-woman-smiling-headshot.webp","p12":"assets/thumbs/p12-studio-portrait-woman-white-top.webp","p13":"assets/thumbs/p13-studio-window-silhouette.webp","g01":"assets/thumbs/g01-ucla-graduate-campus-portrait.webp","g02":"assets/thumbs/g02-ucla-graduate-campus-closeup.webp","g03":"assets/thumbs/g03-ucla-graduate-family-portrait.webp","g04":"assets/thumbs/g04-ucla-graduate-arch-seated.webp","g05":"assets/thumbs/g05-ucla-graduate-arch-standing.webp","g06":"assets/thumbs/g06-graduation-black-white-photo-strip.webp","g07":"assets/thumbs/g07-ucla-graduate-campus-towers.webp","g08":"assets/thumbs/g08-ucla-graduate-fountain-seated.webp","g09":"assets/thumbs/g09-ucla-graduate-diploma-banner.webp","g10":"assets/thumbs/g10-ucla-graduate-fountain-standing.webp","g11":"assets/thumbs/g11-ucla-graduate-indoor-closeup.webp","g12":"assets/thumbs/g12-ucla-graduation-ceremony-closeup.webp","g13":"assets/thumbs/g13-ucla-graduation-ceremony-wide.webp","g14":"assets/thumbs/g14-ucla-graduation-processional.webp","g15":"assets/thumbs/g15-ucla-graduates-duo-portrait.webp","g16":"assets/thumbs/g16-graduation-diploma-original.webp","g17":"assets/thumbs/g17-ucla-commencement-graduate-portrait.webp","g18":"assets/thumbs/g18-ucla-commencement-duo-portrait.webp","g19":"assets/thumbs/g19-ucla-commencement-family-portrait.webp","e01":"assets/thumbs/e01-wedding-bouquet-portrait.webp","e02":"assets/thumbs/e02-wedding-bride-reception-entrance.webp","e03":"assets/thumbs/e03-wedding-reception-dance.webp","e04":"assets/thumbs/e04-wedding-reception-dance-candid.webp","e05":"assets/thumbs/e05-wedding-couple-reaction.webp","e06":"assets/thumbs/e06-wedding-cake-display.webp","e07":"assets/thumbs/e07-wedding-couple-cake-table.webp","e08":"assets/thumbs/e08-wedding-guest-portrait.webp","e09":"assets/thumbs/e09-wedding-toast-candid.webp","e10":"assets/thumbs/e10-wedding-gift-opening.webp","e11":"assets/thumbs/e11-wedding-guests-embrace.webp","e12":"assets/thumbs/e12-wedding-venue-archway.webp","e13":"assets/thumbs/e13-quinceanera-family-floral-throne.webp","e14":"assets/thumbs/e14-quinceanera-friends-night-portrait.webp","e15":"assets/thumbs/e15-quinceanera-throne-portrait.webp","w01":"assets/thumbs/w01-1000044614.webp","w02":"assets/thumbs/w02-1000044609.webp","w03":"assets/thumbs/w03-1000044610.webp","w04":"assets/thumbs/w04-1000044612.webp","w05":"assets/thumbs/w05-1000044613.webp","w06":"assets/thumbs/w06-1000044618.webp","w07":"assets/thumbs/w07-1000044619.webp","w08":"assets/thumbs/w08-1000044620.webp","w09":"assets/thumbs/w09-1000044621.webp","w10":"assets/thumbs/w10-1000044622.webp","w11":"assets/thumbs/w11-1000044623.webp","w12":"assets/thumbs/w12-1000044624.webp","w13":"assets/thumbs/w13-1000044625.webp","w15":"assets/thumbs/w15-1000044635.webp","w16":"assets/thumbs/w16-1000044636.webp","nature-antelope":"assets/thumbs/n01-nature-antelope.webp","nature-rhino-reflection":"assets/thumbs/n02-nature-rhino-reflection.webp","nature-cheetah":"assets/thumbs/n03-nature-cheetah.webp","nature-meerkat":"assets/thumbs/n04-nature-meerkat.webp","nature-elephant":"assets/thumbs/n05-nature-elephant.webp","nature-eagle-profile":"assets/thumbs/n06-nature-eagle-profile.webp","nature-eagle-perched":"assets/thumbs/n07-nature-eagle-perched.webp","nature-pigeons-carving":"assets/thumbs/n08-nature-pigeons-carving.webp","nature-flamingo-flock":"assets/thumbs/n09-nature-flamingo-flock.webp","nature-flamingo-portrait":"assets/thumbs/n10-nature-flamingo-portrait.webp","nature-longtail-bird":"assets/thumbs/n11-nature-longtail-bird.webp","nature-vulture":"assets/thumbs/n12-nature-vulture.webp","d01":"assets/thumbs/d01-pink-flower-closeup.webp","d02":"assets/thumbs/d02-wedding-flower-bloom.webp","d03":"assets/thumbs/d03-wedding-flower-macro.webp","d04":"assets/thumbs/d04-1000044633.webp","d05":"assets/thumbs/d05-flowering-hedge-maze.webp","d06":"assets/thumbs/d06-1000044608.webp","d07":"assets/thumbs/d07-modern-garden-building.webp","d08":"assets/thumbs/d08-leaf-water-droplet.webp","d09":"assets/thumbs/d09-lakers-buss-championship-ring.webp","d10":"assets/thumbs/d10-lakers-jerry-buss-ring.webp","d11":"assets/thumbs/d11-us-quarter-coin.webp","l01":"assets/thumbs/l01-ocean-sunset-beach-silhouettes.webp","l02":"assets/thumbs/l02-ocean-sunset-flying-bird.webp","l03":"assets/thumbs/l03-1000044569.webp","l04":"assets/thumbs/l04-los-angeles-city-overlook.webp","l05":"assets/thumbs/l05-coastal-estate-garden-aerial.webp","l06":"assets/thumbs/l06-coastal-estate-ocean-aerial.webp","l07":"assets/thumbs/l07-coastal-estate-top-down-aerial.webp","l08":"assets/thumbs/l08-1000044627.webp","l09":"assets/thumbs/l09-1000044628.webp","l10":"assets/thumbs/l10-coastal-beach-city-view.webp","l11":"assets/thumbs/l11-coastal-pier-aerial-banner.webp","l12":"assets/thumbs/l12-ocean-waves-horizon.webp","x01":"assets/thumbs/x01-moon-clouds-eclipse.webp","x02":"assets/thumbs/x02-moon-eclipse-closeup.webp","x03":"assets/thumbs/x03-blood-moon-eclipse.webp"};
const src=f=>ASSETS[f+'.webp']||ASSETS[f]||'';
const thumbSrc=f=>THUMBS[f]||src(f);
const DISPLAY_VARIANTS={"assets/photos/about-classic-chevrolet-side.jpg":{"960":"assets/display/960/about-classic-chevrolet-side.jpg","1600":"assets/display/1600/about-classic-chevrolet-side.jpg"},"assets/photos/d01-pink-flower-closeup.jpg":{"960":"assets/display/960/d01-pink-flower-closeup.jpg","1600":"assets/display/1600/d01-pink-flower-closeup.jpg"},"assets/photos/d02-wedding-flower-bloom.jpg":{"960":"assets/display/960/d02-wedding-flower-bloom.jpg"},"assets/photos/d03-wedding-flower-macro.jpg":{"960":"assets/display/960/d03-wedding-flower-macro.jpg"},"assets/photos/d04-1000044633.jpg":{"960":"assets/display/960/d04-1000044633.jpg","1600":"assets/display/1600/d04-1000044633.jpg"},"assets/photos/d05-flowering-hedge-maze.webp":{"960":"assets/display/960/d05-flowering-hedge-maze.webp","1600":"assets/display/1600/d05-flowering-hedge-maze.webp"},"assets/photos/d06-1000044608.jpg":{"960":"assets/display/960/d06-1000044608.jpg","1600":"assets/display/1600/d06-1000044608.jpg"},"assets/photos/d07-modern-garden-building.webp":{"960":"assets/display/960/d07-modern-garden-building.webp","1600":"assets/display/1600/d07-modern-garden-building.webp"},"assets/photos/d09-lakers-buss-championship-ring.webp":{"960":"assets/display/960/d09-lakers-buss-championship-ring.webp","1600":"assets/display/1600/d09-lakers-buss-championship-ring.webp"},"assets/photos/d10-lakers-jerry-buss-ring.webp":{"960":"assets/display/960/d10-lakers-jerry-buss-ring.webp","1600":"assets/display/1600/d10-lakers-jerry-buss-ring.webp"},"assets/photos/d11-us-quarter-coin.webp":{"960":"assets/display/960/d11-us-quarter-coin.webp","1600":"assets/display/1600/d11-us-quarter-coin.webp"},"assets/photos/e01-wedding-bouquet-portrait.jpg":{"960":"assets/display/960/e01-wedding-bouquet-portrait.jpg"},"assets/photos/e02-wedding-bride-reception-entrance.jpg":{"960":"assets/display/960/e02-wedding-bride-reception-entrance.jpg"},"assets/photos/e03-wedding-reception-dance.jpg":{"960":"assets/display/960/e03-wedding-reception-dance.jpg","1600":"assets/display/1600/e03-wedding-reception-dance.jpg"},"assets/photos/e04-wedding-reception-dance-candid.webp":{"960":"assets/display/960/e04-wedding-reception-dance-candid.webp","1600":"assets/display/1600/e04-wedding-reception-dance-candid.webp"},"assets/photos/e05-wedding-couple-reaction.webp":{"960":"assets/display/960/e05-wedding-couple-reaction.webp","1600":"assets/display/1600/e05-wedding-couple-reaction.webp"},"assets/photos/e06-wedding-cake-display.jpg":{"960":"assets/display/960/e06-wedding-cake-display.jpg"},"assets/photos/e07-wedding-couple-cake-table.webp":{"960":"assets/display/960/e07-wedding-couple-cake-table.webp","1600":"assets/display/1600/e07-wedding-couple-cake-table.webp"},"assets/photos/e08-wedding-guest-portrait.jpg":{"960":"assets/display/960/e08-wedding-guest-portrait.jpg","1600":"assets/display/1600/e08-wedding-guest-portrait.jpg"},"assets/photos/e09-wedding-toast-candid.webp":{"960":"assets/display/960/e09-wedding-toast-candid.webp","1600":"assets/display/1600/e09-wedding-toast-candid.webp"},"assets/photos/e10-wedding-gift-opening.webp":{"960":"assets/display/960/e10-wedding-gift-opening.webp","1600":"assets/display/1600/e10-wedding-gift-opening.webp"},"assets/photos/e11-wedding-guests-embrace.jpg":{"960":"assets/display/960/e11-wedding-guests-embrace.jpg","1600":"assets/display/1600/e11-wedding-guests-embrace.jpg"},"assets/photos/e12-wedding-venue-archway.webp":{"960":"assets/display/960/e12-wedding-venue-archway.webp"},"assets/photos/e13-quinceanera-family-floral-throne.webp":{"960":"assets/display/960/e13-quinceanera-family-floral-throne.webp","1600":"assets/display/1600/e13-quinceanera-family-floral-throne.webp"},"assets/photos/e14-quinceanera-friends-night-portrait.webp":{"960":"assets/display/960/e14-quinceanera-friends-night-portrait.webp","1600":"assets/display/1600/e14-quinceanera-friends-night-portrait.webp"},"assets/photos/e15-quinceanera-throne-portrait.webp":{"960":"assets/display/960/e15-quinceanera-throne-portrait.webp","1600":"assets/display/1600/e15-quinceanera-throne-portrait.webp"},"assets/photos/g01-ucla-graduate-campus-portrait.jpg":{"960":"assets/display/960/g01-ucla-graduate-campus-portrait.jpg"},"assets/photos/g02-ucla-graduate-campus-closeup.jpg":{"960":"assets/display/960/g02-ucla-graduate-campus-closeup.jpg"},"assets/photos/g03-ucla-graduate-family-portrait.webp":{"960":"assets/display/960/g03-ucla-graduate-family-portrait.webp","1600":"assets/display/1600/g03-ucla-graduate-family-portrait.webp"},"assets/photos/g04-ucla-graduate-arch-seated.webp":{"960":"assets/display/960/g04-ucla-graduate-arch-seated.webp","1600":"assets/display/1600/g04-ucla-graduate-arch-seated.webp"},"assets/photos/g05-ucla-graduate-arch-standing.jpg":{"960":"assets/display/960/g05-ucla-graduate-arch-standing.jpg","1600":"assets/display/1600/g05-ucla-graduate-arch-standing.jpg"},"assets/photos/g06-graduation-black-white-photo-strip.webp":{"960":"assets/display/960/g06-graduation-black-white-photo-strip.webp","1600":"assets/display/1600/g06-graduation-black-white-photo-strip.webp"},"assets/photos/g07-ucla-graduate-campus-towers.jpg":{"960":"assets/display/960/g07-ucla-graduate-campus-towers.jpg"},"assets/photos/g08-ucla-graduate-fountain-seated.jpg":{"960":"assets/display/960/g08-ucla-graduate-fountain-seated.jpg"},"assets/photos/g09-ucla-graduate-diploma-banner.jpg":{"960":"assets/display/960/g09-ucla-graduate-diploma-banner.jpg"},"assets/photos/g10-ucla-graduate-fountain-standing.jpg":{"960":"assets/display/960/g10-ucla-graduate-fountain-standing.jpg"},"assets/photos/g11-ucla-graduate-indoor-closeup.jpg":{"960":"assets/display/960/g11-ucla-graduate-indoor-closeup.jpg"},"assets/photos/g12-ucla-graduation-ceremony-closeup.jpg":{"960":"assets/display/960/g12-ucla-graduation-ceremony-closeup.jpg"},"assets/photos/g13-ucla-graduation-ceremony-wide.jpg":{"960":"assets/display/960/g13-ucla-graduation-ceremony-wide.jpg"},"assets/photos/g14-ucla-graduation-processional.jpg":{"960":"assets/display/960/g14-ucla-graduation-processional.jpg","1600":"assets/display/1600/g14-ucla-graduation-processional.jpg"},"assets/photos/g15-ucla-graduates-duo-portrait.webp":{"960":"assets/display/960/g15-ucla-graduates-duo-portrait.webp","1600":"assets/display/1600/g15-ucla-graduates-duo-portrait.webp"},"assets/photos/g16-graduation-diploma-original.jpg":{"960":"assets/display/960/g16-graduation-diploma-original.jpg"},"assets/photos/g17-ucla-commencement-graduate-portrait.jpg":{"960":"assets/display/960/g17-ucla-commencement-graduate-portrait.jpg","1600":"assets/display/1600/g17-ucla-commencement-graduate-portrait.jpg"},"assets/photos/g18-ucla-commencement-duo-portrait.webp":{"960":"assets/display/960/g18-ucla-commencement-duo-portrait.webp","1600":"assets/display/1600/g18-ucla-commencement-duo-portrait.webp"},"assets/photos/g19-ucla-commencement-family-portrait.webp":{"960":"assets/display/960/g19-ucla-commencement-family-portrait.webp","1600":"assets/display/1600/g19-ucla-commencement-family-portrait.webp"},"assets/photos/l01-ocean-sunset-beach-silhouettes.webp":{"960":"assets/display/960/l01-ocean-sunset-beach-silhouettes.webp","1600":"assets/display/1600/l01-ocean-sunset-beach-silhouettes.webp"},"assets/photos/l02-ocean-sunset-flying-bird.webp":{"960":"assets/display/960/l02-ocean-sunset-flying-bird.webp","1600":"assets/display/1600/l02-ocean-sunset-flying-bird.webp"},"assets/photos/l03-1000044569.webp":{"960":"assets/display/960/l03-1000044569.webp","1600":"assets/display/1600/l03-1000044569.webp"},"assets/photos/l04-los-angeles-city-overlook.webp":{"960":"assets/display/960/l04-los-angeles-city-overlook.webp","1600":"assets/display/1600/l04-los-angeles-city-overlook.webp"},"assets/photos/l05-coastal-estate-garden-aerial.webp":{"960":"assets/display/960/l05-coastal-estate-garden-aerial.webp","1600":"assets/display/1600/l05-coastal-estate-garden-aerial.webp"},"assets/photos/l06-coastal-estate-ocean-aerial.webp":{"960":"assets/display/960/l06-coastal-estate-ocean-aerial.webp","1600":"assets/display/1600/l06-coastal-estate-ocean-aerial.webp"},"assets/photos/l07-coastal-estate-top-down-aerial.webp":{"960":"assets/display/960/l07-coastal-estate-top-down-aerial.webp","1600":"assets/display/1600/l07-coastal-estate-top-down-aerial.webp"},"assets/photos/l08-1000044627.jpg":{"960":"assets/display/960/l08-1000044627.jpg","1600":"assets/display/1600/l08-1000044627.jpg"},"assets/photos/l09-1000044628.jpg":{"960":"assets/display/960/l09-1000044628.jpg"},"assets/photos/l10-coastal-beach-city-view.webp":{"960":"assets/display/960/l10-coastal-beach-city-view.webp","1600":"assets/display/1600/l10-coastal-beach-city-view.webp"},"assets/photos/l11-coastal-pier-aerial-banner.webp":{"960":"assets/display/960/l11-coastal-pier-aerial-banner.webp","1600":"assets/display/1600/l11-coastal-pier-aerial-banner.webp"},"assets/photos/l12-ocean-waves-horizon.webp":{"960":"assets/display/960/l12-ocean-waves-horizon.webp","1600":"assets/display/1600/l12-ocean-waves-horizon.webp"},"assets/photos/n01-nature-antelope.webp":{"960":"assets/display/960/n01-nature-antelope.webp","1600":"assets/display/1600/n01-nature-antelope.webp"},"assets/photos/n02-nature-rhino-reflection.webp":{"960":"assets/display/960/n02-nature-rhino-reflection.webp","1600":"assets/display/1600/n02-nature-rhino-reflection.webp"},"assets/photos/n03-nature-cheetah.webp":{"960":"assets/display/960/n03-nature-cheetah.webp","1600":"assets/display/1600/n03-nature-cheetah.webp"},"assets/photos/n04-nature-meerkat.webp":{"960":"assets/display/960/n04-nature-meerkat.webp","1600":"assets/display/1600/n04-nature-meerkat.webp"},"assets/photos/n05-nature-elephant.webp":{"960":"assets/display/960/n05-nature-elephant.webp","1600":"assets/display/1600/n05-nature-elephant.webp"},"assets/photos/n06-nature-eagle-profile.webp":{"960":"assets/display/960/n06-nature-eagle-profile.webp","1600":"assets/display/1600/n06-nature-eagle-profile.webp"},"assets/photos/n07-nature-eagle-perched.webp":{"960":"assets/display/960/n07-nature-eagle-perched.webp","1600":"assets/display/1600/n07-nature-eagle-perched.webp"},"assets/photos/n08-nature-pigeons-carving.webp":{"960":"assets/display/960/n08-nature-pigeons-carving.webp","1600":"assets/display/1600/n08-nature-pigeons-carving.webp"},"assets/photos/n09-nature-flamingo-flock.webp":{"960":"assets/display/960/n09-nature-flamingo-flock.webp","1600":"assets/display/1600/n09-nature-flamingo-flock.webp"},"assets/photos/n10-nature-flamingo-portrait.webp":{"960":"assets/display/960/n10-nature-flamingo-portrait.webp","1600":"assets/display/1600/n10-nature-flamingo-portrait.webp"},"assets/photos/n11-nature-longtail-bird.webp":{"960":"assets/display/960/n11-nature-longtail-bird.webp","1600":"assets/display/1600/n11-nature-longtail-bird.webp"},"assets/photos/n12-nature-vulture.webp":{"960":"assets/display/960/n12-nature-vulture.webp","1600":"assets/display/1600/n12-nature-vulture.webp"},"assets/photos/p01-black-white-over-shoulder-portrait.webp":{"960":"assets/display/960/p01-black-white-over-shoulder-portrait.webp","1600":"assets/display/1600/p01-black-white-over-shoulder-portrait.webp"},"assets/photos/p02-railway-fence-portrait.jpg":{"960":"assets/display/960/p02-railway-fence-portrait.jpg","1600":"assets/display/1600/p02-railway-fence-portrait.jpg"},"assets/photos/p03-railway-platform-walking-portrait.jpg":{"960":"assets/display/960/p03-railway-platform-walking-portrait.jpg","1600":"assets/display/1600/p03-railway-platform-walking-portrait.jpg"},"assets/photos/p04-beach-red-dress-rocks-portrait.webp":{"960":"assets/display/960/p04-beach-red-dress-rocks-portrait.webp","1600":"assets/display/1600/p04-beach-red-dress-rocks-portrait.webp"},"assets/photos/p05-beach-red-dress-walking-portrait.webp":{"960":"assets/display/960/p05-beach-red-dress-walking-portrait.webp","1600":"assets/display/1600/p05-beach-red-dress-walking-portrait.webp"},"assets/photos/p06-studio-portrait-woman-black-and-white.webp":{"960":"assets/display/960/p06-studio-portrait-woman-black-and-white.webp","1600":"assets/display/1600/p06-studio-portrait-woman-black-and-white.webp"},"assets/photos/p07-studio-portrait-woman-color.jpg":{"960":"assets/display/960/p07-studio-portrait-woman-color.upright.webp","1600":"assets/display/1600/p07-studio-portrait-woman-color.upright.webp"},"assets/photos/p08-studio-portrait-woman-full-body-black-and-white.webp":{"960":"assets/display/960/p08-studio-portrait-woman-full-body-black-and-white.webp","1600":"assets/display/1600/p08-studio-portrait-woman-full-body-black-and-white.webp"},"assets/photos/p09-studio-portrait-woman-full-body-color.jpg":{"960":"assets/display/960/p09-studio-portrait-woman-full-body-color.upright.webp","1600":"assets/display/1600/p09-studio-portrait-woman-full-body-color.upright.webp"},"assets/photos/p10-studio-portrait-woman-mirror-black-and-white.webp":{"960":"assets/display/960/p10-studio-portrait-woman-mirror-black-and-white.webp","1600":"assets/display/1600/p10-studio-portrait-woman-mirror-black-and-white.webp"},"assets/photos/p11-studio-portrait-woman-smiling-headshot.jpg":{"960":"assets/display/960/p11-studio-portrait-woman-smiling-headshot.jpg","1600":"assets/display/1600/p11-studio-portrait-woman-smiling-headshot.jpg"},"assets/photos/p12-studio-portrait-woman-white-top.jpg":{"960":"assets/display/960/p12-studio-portrait-woman-white-top.upright.webp","1600":"assets/display/1600/p12-studio-portrait-woman-white-top.upright.webp"},"assets/photos/p13-studio-window-silhouette.webp":{"960":"assets/display/960/p13-studio-window-silhouette.webp","1600":"assets/display/1600/p13-studio-window-silhouette.webp"},"assets/photos/p14-couple-beach-sunset-portrait.jpg":{"960":"assets/display/960/p14-couple-beach-sunset-portrait.jpg","1600":"assets/display/1600/p14-couple-beach-sunset-portrait.jpg"},"assets/photos/p15-smoke-portrait-hoodie.webp":{"960":"assets/display/960/p15-smoke-portrait-hoodie.webp","1600":"assets/display/1600/p15-smoke-portrait-hoodie.webp"},"assets/photos/s01-sport-1.webp":{"960":"assets/display/960/s01-sport-1.webp"},"assets/photos/s02-sport-2.webp":{"960":"assets/display/960/s02-sport-2.webp"},"assets/photos/s03-sport-4.webp":{"960":"assets/display/960/s03-sport-4.webp"},"assets/photos/s04-sport-6.webp":{"960":"assets/display/960/s04-sport-6.webp"},"assets/photos/s05-sport-7.webp":{"960":"assets/display/960/s05-sport-7.webp"},"assets/photos/s06-sport-8.webp":{"960":"assets/display/960/s06-sport-8.webp"},"assets/photos/s07-sport-9.webp":{"960":"assets/display/960/s07-sport-9.webp"},"assets/photos/s08-sport-11.webp":{"960":"assets/display/960/s08-sport-11.webp"},"assets/photos/s10-sport-15.webp":{"960":"assets/display/960/s10-sport-15.webp"},"assets/photos/s11-sport-19.webp":{"960":"assets/display/960/s11-sport-19.webp"},"assets/photos/w01-1000044614.jpg":{"960":"assets/display/960/w01-1000044614.jpg","1600":"assets/display/1600/w01-1000044614.jpg"},"assets/photos/w02-1000044609.webp":{"960":"assets/display/960/w02-1000044609.webp","1600":"assets/display/1600/w02-1000044609.webp"},"assets/photos/w03-1000044610.jpg":{"960":"assets/display/960/w03-1000044610.jpg","1600":"assets/display/1600/w03-1000044610.jpg"},"assets/photos/w04-1000044612.jpg":{"960":"assets/display/960/w04-1000044612.jpg","1600":"assets/display/1600/w04-1000044612.jpg"},"assets/photos/w05-1000044613.jpg":{"960":"assets/display/960/w05-1000044613.jpg","1600":"assets/display/1600/w05-1000044613.jpg"},"assets/photos/w06-1000044618.webp":{"960":"assets/display/960/w06-1000044618.webp","1600":"assets/display/1600/w06-1000044618.webp"},"assets/photos/w07-1000044619.webp":{"960":"assets/display/960/w07-1000044619.webp","1600":"assets/display/1600/w07-1000044619.webp"},"assets/photos/w08-1000044620.jpg":{"960":"assets/display/960/w08-1000044620.jpg","1600":"assets/display/1600/w08-1000044620.jpg"},"assets/photos/w09-1000044621.webp":{"960":"assets/display/960/w09-1000044621.webp","1600":"assets/display/1600/w09-1000044621.webp"},"assets/photos/w10-1000044622.webp":{"960":"assets/display/960/w10-1000044622.webp","1600":"assets/display/1600/w10-1000044622.webp"},"assets/photos/w11-1000044623.webp":{"960":"assets/display/960/w11-1000044623.webp","1600":"assets/display/1600/w11-1000044623.webp"},"assets/photos/w12-1000044624.jpg":{"960":"assets/display/960/w12-1000044624.jpg","1600":"assets/display/1600/w12-1000044624.jpg"},"assets/photos/w13-1000044625.webp":{"960":"assets/display/960/w13-1000044625.webp","1600":"assets/display/1600/w13-1000044625.webp"},"assets/photos/w15-1000044635.jpg":{"960":"assets/display/960/w15-1000044635.jpg"},"assets/photos/w16-1000044636.webp":{"960":"assets/display/960/w16-1000044636.webp"},"assets/photos/x01-moon-clouds-eclipse.jpg":{"960":"assets/display/960/x01-moon-clouds-eclipse.jpg"},"assets/photos/x02-moon-eclipse-closeup.jpg":{"960":"assets/display/960/x02-moon-eclipse-closeup.jpg","1600":"assets/display/1600/x02-moon-eclipse-closeup.jpg"},"assets/photos/x03-blood-moon-eclipse.webp":{"960":"assets/display/960/x03-blood-moon-eclipse.webp"}};
const displaySrc=(f,kind='full')=>{const original=src(f);if(kind==='thumb')return thumbSrc(f);if(kind==='full')return original;const sizes=DISPLAY_VARIANTS[original];if(!sizes)return original;if(kind==='hero'){const mobile=innerWidth<=700;return (mobile||(innerWidth<=1600&&devicePixelRatio<=1.5))?(sizes[1600]||original):original;}const mobile=innerWidth<=700;const desired=(kind==='tile'||kind==='about'||kind==='flow-side')&&mobile?960:1600;return sizes[desired]||sizes[1600]||original};
const q=new URLSearchParams(location.search);
const publicSite=['swerbzshotz.com','www.swerbzshotz.com'].includes(location.hostname.toLowerCase());
const bookingEndpoint='https://formspree.io/f/xbdvalzn';
function analyticsEvent(event){if(!publicSite)return;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event})}
if(publicSite){
 window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtm.js?id=GTM-K4Z4ZJNW';document.head.append(tag);
}
const legacyHash=location.hash.slice(1).toLowerCase();
const legacyRoutes={hero:'home',home:'home','main-content':'home',gallery:'gallery',categories:'gallery','client-galleries':'gallery',about:'about','la-story':'about',contact:'about',faq:'faq',pricing:'faq',booking:'home'};
const initialCover=/^cover-([0-4])$/.exec(legacyHash);
const initialBooking=legacyHash==='booking';
const initialRoute=initialCover?'cover':legacyRoutes[legacyHash]||q.get('page')||'home';
const data=[
 {name:'Sports',desc:'Teams, athletes & game-day coverage',photos:["sport-1","sport-2","sport-4","sport-6","sport-7","sport-8","sport-9","sport-11","sport-12","sport-15","sport-19"],title:'LOS ANGELES SPORTS PHOTOGRAPHY.',subtitle:'Game-day action, college athletics, teams and tournaments.'},
 {name:'Portraits & Couples',desc:'Personal moments',photos:["p01","p02","p03","p04","p05","p14","p15","p06","p07","p08","p09","p10","p11","p12","p13"],title:'PORTRAITS & COUPLES.',subtitle:'Real connections, expressive portraits and meaningful moments.'},
 {name:'Graduations & Events',desc:'Celebrate the milestones',photos:["g01","g02","g03","g04","g05","g06","g07","g08","g09","g10","g11","g12","g13","g14","g15","g16","g17","g18","g19","e01","e02","e03","e04","e05","e06","e07","e08","e09","e10","e11","e12","e13","e14","e15"],title:'GRADUATIONS & EVENTS.',subtitle:'Celebrate the milestones and the people who make them special.'},
 {name:'Nature & Macro',desc:'A closer look',photos:["w01","w02","w03","w04","w05","w06","w07","w08","w09","w10","w11","w12","w13","w15","w16","nature-antelope","nature-rhino-reflection","nature-cheetah","nature-meerkat","nature-elephant","nature-eagle-profile","nature-eagle-perched","nature-pigeons-carving","nature-flamingo-flock","nature-flamingo-portrait","nature-longtail-bird","nature-vulture","d01","d02","d03","d04","d05","d06","d07","d08","d09","d10","d11"],title:'NATURE & MACRO.',subtitle:'Look closer at the textures, details and beauty of the natural world.'},
 {name:'Landscapes',desc:'Places & perspectives',photos:["l01","l02","l03","l04","l05","l06","l07","l08","l09","l10","l11","l12","x01","x02","x03"],title:'LANDSCAPES & CITYSCAPES.',subtitle:'Los Angeles and the changing perspectives of the world around us.'}
];
const safe=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let route=['home','gallery','cover','faq','about'].includes(initialRoute)?initialRoute:'home',category=initialCover?Number(initialCover[1]):Math.max(0,Math.min(4,Number(q.get('cat'))||0)),flowIndex=2,la=q.get('la')||'a',paused=matchMedia('(prefers-reduced-motion: reduce)').matches, timers=[],controlsOpen=false;
const bentoHighlights=[["sport-8","sport-12","sport-9","sport-1"],["p04","p01","p11","p13"],["e04","e15","e12","g03"],["w02","w01","nature-meerkat","nature-flamingo-portrait"],["l03","l04","l08","l12"]];
const collectionGroups=[[{"label":"Game day","count":11}],[{"label":"Lifestyle & couples","count":7},{"label":"Studio portraits","count":8}],[{"label":"Graduation","count":19},{"label":"Weddings","count":12},{"label":"Quinceañeras","count":3}],[{"label":"Wildlife & animals","count":27},{"label":"Nature & macro details","count":11}],[{"label":"Landscapes & cityscapes","count":12},{"label":"Night sky","count":3}]];
const highlightIndices=bentoHighlights.map((list,i)=>list.map(key=>data[i].photos.indexOf(key)));
let tileIndex=highlightIndices.map(list=>list[0]),heroIndex=0;flowIndex=highlightIndices[category][0];
const bentoDots=(i,index)=>dots(highlightIndices[i].length,Math.max(0,highlightIndices[i].indexOf(index)));
const cadence=[
  {hold:4200,first:900,duration:850,drift:10},
  {hold:6200,first:2400,duration:1080,drift:5},
  {hold:5100,first:3900,duration:950,drift:8},
  {hold:7200,first:5400,duration:1180,drift:4},
  {hold:8700,first:6900,duration:1260,drift:6}
];
let transitionLog=[];
// Independent desktop and mobile hero playlists; Tom-approved V84 sequence.
const heroPhotosByDevice={desktop:["sport-9","nature-rhino-reflection","sport-7","p05"],mobile:["sport-9","nature-flamingo-flock","sport-6","p05"]};
const heroViewport=matchMedia('(max-width:700px)');
const heroAllowed=new Set(data.flatMap(d=>d.photos));
const requestedHero=q.get('hero-preview')?.split(',');
const heroReview=!publicSite&&Array.isArray(requestedHero)&&requestedHero.length===4&&new Set(requestedHero).size===4&&requestedHero.every(k=>heroAllowed.has(k));
const deviceHeroPhotos=()=>heroPhotosByDevice[heroViewport.matches?'mobile':'desktop'];
let heroPhotos=heroReview?requestedHero:deviceHeroPhotos();
if(heroReview){heroIndex=Math.max(0,Math.min(3,parseInt(q.get('hero-slide'),10)||0));paused=q.get('hero-hold')==='1'||paused;}
heroViewport.addEventListener('change',()=>{
 if(heroReview)return;
 const current=heroPhotos[heroIndex];heroPhotos=deviceHeroPhotos();
 heroIndex=Math.max(0,heroPhotos.indexOf(current));if(route==='home')render();
});
const app=document.querySelector('#app');
const btn=(label,action,secondary=false)=>'<button type="button" class="btn '+(secondary?'secondary':'')+'" data-action="'+action+'">'+safe(label)+'</button>';
const photoAlt={"sport-1":"Basketball players facing off on the court","sport-2":"Contested basketball shot at the rim","sport-4":"Court-level basketball footwork and reflections","sport-6":"Basketball player jumping toward the rim","sport-7":"Women’s basketball team in a game-day huddle","sport-8":"Smiling basketball athlete after a game","sport-9":"Opening tip-off in a packed college basketball arena","sport-11":"Driving layup during a women’s basketball game","sport-12":"Basketball athlete wearing a number 44 jersey","sport-15":"Wide court view during a basketball game","sport-19":"Cinematic edited basketball photograph with glowing shot trail","p01":"Black white over shoulder portrait","p02":"Railway fence portrait","p03":"Railway platform walking portrait","p04":"Beach red dress rocks portrait","p05":"Beach red dress walking portrait","p14":"Couple beach sunset portrait","p15":"Smoke portrait hoodie","p06":"Studio portrait woman black and white","p07":"Studio portrait woman color","p08":"Studio portrait woman full body black and white","p09":"Studio portrait woman full body color","p10":"Studio portrait woman mirror black and white","p11":"Studio portrait woman smiling headshot","p12":"Studio portrait woman white top","p13":"Studio window silhouette","g01":"Ucla graduate campus portrait","g02":"Ucla graduate campus closeup","g03":"Ucla graduate family portrait","g04":"Ucla graduate arch seated","g05":"Ucla graduate arch standing","g06":"Graduation black white photo strip","g07":"Ucla graduate campus towers","g08":"Ucla graduate fountain seated","g09":"Ucla graduate diploma banner","g10":"Ucla graduate fountain standing","g11":"Ucla graduate indoor closeup","g12":"Ucla graduation ceremony closeup","g13":"Ucla graduation ceremony wide","g14":"Ucla graduation processional","g15":"Ucla graduates duo portrait","g16":"Graduation diploma original","g17":"Ucla commencement graduate portrait","g18":"Ucla commencement duo portrait","g19":"Ucla commencement family portrait","e01":"Wedding bouquet portrait","e02":"Wedding bride reception entrance","e03":"Wedding reception dance","e04":"Wedding reception dance candid","e05":"Wedding couple reaction","e06":"Wedding cake display","e07":"Wedding couple cake table","e08":"Wedding guest portrait","e09":"Wedding toast candid","e10":"Wedding gift opening","e11":"Wedding guests embrace","e12":"Wedding venue archway","e13":"Quinceanera family floral throne","e14":"Quinceanera friends night portrait","e15":"Quinceanera throne portrait","w01":"Hummingbird in flight against a softly blurred background","w02":"Hawk feeding among leafy branches","w03":"Hummingbird beside bright red flowers","w04":"Hummingbird feeding among red blossoms","w05":"Hummingbird with spread wings above red flowers","w06":"Tarantula on a camera bag viewed from above","w07":"Tarantula on a textured camera bag","w08":"Close-up of a tarantula on a tattooed arm","w09":"Alternate tarantula photograph on a camera bag","w10":"Tarantula on a wrist and hand","w11":"Tarantula on wood substrate","w12":"Tarantula viewed from above in an enclosure","w13":"Red-eared slider turtle supported above water","w15":"Hummingbird approaching a red feeder","w16":"Hummingbird hovering beside a feeder","nature-antelope":"Horned antelope walking across grass in front of rocky terrain","nature-rhino-reflection":"Rhinoceros drinking at a pond, reflected in the water","nature-cheetah":"Cheetah resting in sunlight among leafy greenery","nature-meerkat":"Meerkat perched on a rock against a warm softly blurred background","nature-elephant":"Elephant walking across a grassy enclosure","nature-eagle-profile":"Bald eagle in profile against a blue sky","nature-eagle-perched":"Bald eagle perched on a branch against green foliage","nature-pigeons-carving":"Pigeons perched atop a carved stone structure","nature-flamingo-flock":"Group of bright pink flamingos standing beside a tree","nature-flamingo-portrait":"Flamingo bending its neck to preen its feathers","nature-longtail-bird":"Long-tailed bird with a yellow crown and blue bill perched on a branch","nature-vulture":"Close-up portrait of a king vulture with colorful facial markings","d01":"Pink flower closeup","d02":"Wedding flower bloom","d03":"Wedding flower macro","d04":"Pink flowers among shaded branches","d05":"Flowering hedge maze","d06":"Close-up of organic textures against green background","d07":"Modern garden building","d08":"Leaf water droplet","d09":"Lakers buss championship ring","d10":"Lakers jerry buss ring","d11":"Us quarter coin","l01":"Ocean sunset beach silhouettes","l02":"Ocean sunset flying bird","l03":"Panoramic coastal aerial landscape","l04":"Los angeles city overlook","l05":"Coastal estate garden aerial","l06":"Coastal estate ocean aerial","l07":"Coastal estate top down aerial","l08":"Red sunset clouds over a dark city horizon","l09":"Palm silhouette against dramatic red sunset clouds","l10":"Coastal beach city view","l11":"Coastal pier aerial banner","l12":"Ocean waves horizon","x01":"Lunar eclipse surrounded by clouds","x02":"Close-up of a partially eclipsed moon","x03":"Blood moon during a lunar eclipse"};
const im=(f,cls='',alt='',kind='full',lazy=false)=>'<img class="'+cls+'" src="'+displaySrc(f,kind)+'" alt="'+safe(alt?(photoAlt[f]||alt):'')+'" decoding="async"'+(kind==='hero'?' fetchpriority="high"':lazy?' loading="lazy" fetchpriority="low"':'')+'>';
const dots=(n=3,i=0)=>'<span class="dots" aria-hidden="true">'+Array.from({length:n},(_,j)=>'<span class="dot '+(i===j?'active':'')+'"></span>').join('')+'</span>';
const SS_ICONS={"arrow-up-right":"<path d=\"M6.5 17.5 17.5 6.5M8.5 6.5h9v9\"/>","chevron-left":"<path d=\"m14.8 5.6-6.4 6.4 6.4 6.4\"/>","chevron-right":"<path d=\"m9.2 5.6 6.4 6.4-6.4 6.4\"/>","arrow-left":"<path d=\"M19 12H5m6-6-6 6 6 6\"/>","menu":"<path d=\"M5 6.5h14M5 12h10.5M5 17.5h14\"/>","close":"<path d=\"M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>","play":"<path d=\"M7 5.9 Q7 4.3 8.6 5.2 L18.8 10.6 Q21 12 18.8 13.4 L8.6 18.8 Q7 19.7 7 18.1Z\" fill=\"currentColor\" stroke=\"none\"/>","pause":"<rect x=\"6.5\" y=\"5\" width=\"4.1\" height=\"14\" rx=\"2.05\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"13.4\" y=\"5\" width=\"4.1\" height=\"14\" rx=\"2.05\" fill=\"currentColor\" stroke=\"none\"/>","expand":"<path d=\"M9 4.75h-4.25V9M15 4.75h4.25V9M19.25 15v4.25H15M4.75 15v4.25H9\"/>","plus":"<path d=\"M12 5v14M5 12h14\"/>","minus":"<path d=\"M5 12h14\"/>","chevron-down":"<path d=\"m5.6 9.3 6.4 6.4 6.4-6.4\"/>","mail":"<rect x=\"3.5\" y=\"5.75\" width=\"17\" height=\"12.5\" rx=\"2.25\"/><path d=\"m4.4 7.1 7.6 5.4 7.6-5.4\"/>","camera":"<path d=\"M8.2 6.4 9.6 4.5h4.8l1.4 1.9h3.1A2.6 2.6 0 0 1 21.5 9v8a2.6 2.6 0 0 1-2.6 2.6H5.1A2.6 2.6 0 0 1 2.5 17V9a2.6 2.6 0 0 1 2.6-2.6h3.1Z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>","photo-stack":"<g transform=\"scale(.6)\" stroke-width=\"2.7\"><rect x=\"8\" y=\"7\" width=\"23\" height=\"20\" rx=\"3\"/><path d=\"M4 13v15a4 4 0 0 0 4 4h18M10 23l6-6 4 3 4-4 5 4\"/><circle cx=\"24.5\" cy=\"13\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></g>","focus-box":"<g transform=\"scale(.6)\" stroke-width=\"2.3\"><path d=\"M14 8H8v6m18-6h6v6m0 12v6h-6m-12 0H8v-6\"/></g>","crescent-left":"<g transform=\"scale(.6)\"><path d=\"M28.38 3.75Q30.38 4.75 29.12 7.25L22.62 20.00L29.12 32.75Q30.38 35.25 28.38 36.25Q27.12 37.00 25.38 35.50L11.38 22.00Q9.38 20.25 11.38 18.25L25.38 4.75Q26.88 3.25 28.38 3.75Z\" fill=\"currentColor\" stroke=\"none\"/></g>","crescent-right":"<g transform=\"scale(.6) translate(40 0) scale(-1 1)\"><path d=\"M28.38 3.75Q30.38 4.75 29.12 7.25L22.62 20.00L29.12 32.75Q30.38 35.25 28.38 36.25Q27.12 37.00 25.38 35.50L11.38 22.00Q9.38 20.25 11.38 18.25L25.38 4.75Q26.88 3.25 28.38 3.75Z\" fill=\"currentColor\" stroke=\"none\"/></g>"};
const icon=(name)=>'<svg class="ss-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" data-icon="'+name+'">'+SS_ICONS[name]+'</svg>';
const catIcons=["<path fill=\"currentColor\" stroke=\"none\" d=\"M11.2 2.04a10 10 0 0 0-5.1 1.88C8.5 5.6 9.5 8.2 9.7 11.2h1.5V2.04zM12.8 2.04v9.16h1.5c.2-3 1.2-5.6 3.6-7.28a10 10 0 0 0-5.1-1.88zM4.8 5.05A10 10 0 0 0 2.04 11.2h6.04C7.85 8.55 6.8 6.52 4.8 5.05zM19.2 5.05c-2 1.47-3.05 3.5-3.28 6.15h6.04a10 10 0 0 0-2.76-6.15zM2.04 12.8a10 10 0 0 0 2.76 6.15c2-1.47 3.05-3.5 3.28-6.15H2.04zM15.92 12.8c.23 2.65 1.28 4.68 3.28 6.15a10 10 0 0 0 2.76-6.15h-6.04zM11.2 12.8H9.7c-.2 3-1.2 5.6-3.6 7.28a10 10 0 0 0 5.1 1.88V12.8zm1.6 0v9.16a10 10 0 0 0 5.1-1.88c-2.4-1.68-3.4-4.28-3.6-7.28h-1.5z\"/>","<path d=\"M7.4 11.4a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4zm9.2 0a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4zM1.8 20v-2.5c0-3 2.4-4.8 5.5-4.8s5.6 1.8 5.6 4.8V20H1.8zm12.7 0v-2.5c0-1.4-.4-2.6-1.2-3.5.9-.8 2.1-1.3 3.5-1.3 3 0 5.4 1.8 5.4 4.8V20h-7.7z\" fill=\"currentColor\" stroke=\"none\"/>","<g transform=\"translate(-.5 .6)\"><path d=\"M2 22 8.1 9.4c.3 2 3.7 5.1 7.4 6.7L2 22z\" fill=\"currentColor\" stroke=\"none\"/><ellipse cx=\"12.3\" cy=\"11.8\" rx=\"4.6\" ry=\"1.6\" transform=\"rotate(44 12.3 11.8)\" stroke-width=\"1.6\"/></g><path d=\"M14.5 1.1v5.6M11.7 3.9h5.6M20.6 6.65v3.5M18.85 8.4h3.5\" stroke-width=\"1.6\"/>","<path d=\"M11.8 13.5C5.9 13.9 2.1 9.5 2.4 3.2c6.3-.2 10.2 3.3 10.1 9.6C14.1 6.2 17.8 3.4 22 3.7c.4 6.5-3.5 11.2-9.1 11.4-.7 3.5-3.1 6.4-7.1 8l-.8-1.7c3.9-1.8 6.1-4.4 6.8-7.9z\" fill=\"currentColor\" stroke=\"none\"/>","<path d=\"M1 20 8.5 7 14 17l3.5-6L23 20H1z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17.5\" cy=\"6\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M3 22h18\" />"];
const catIcon=i=>'<svg class="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+catIcons[i]+'</svg>';
const nav=active=>'<header class="nav"><a class="brand" href="#home" data-route="home"><span class="logo-plate"><img src="'+'assets/logo-outlined.svg'+'" alt=""></span><div class="logo-word">SWERBZSHOTZ<span class="tag">CAPTURE EVERY MOMENT</span></div></a><nav class="navlinks" aria-label="Main navigation">'+['Home','Gallery','About','FAQ'].map(l=>'<a href="#'+l.toLowerCase()+'" data-route="'+l.toLowerCase()+'" class="'+(l===active?'active':'')+'"'+(l===active?' aria-current="page"':'')+'>'+l+'</a>').join('')+btn('Book a Shoot','book')+'</nav>'+(active==='Home'?'<button type="button" class="btn hero-nav-book" data-action="book">Book a Shoot</button>':'')+'<button class="menu" aria-label="Open menu" aria-expanded="false" data-action="menu">'+'<svg class="ss-icon menu-morph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path class="menu-line-top" d="M5 6H19"/><path class="menu-line-middle" d="M5 12H19"/><path class="menu-line-bottom" d="M5 18H19"/></svg>'+'</button><button class="mobile-menu-backdrop" type="button" data-action="menu-close" aria-label="Dismiss menu" tabindex="-1"></button><nav class="menu-panel" aria-label="Mobile menu">'+['Home','Gallery','About','FAQ'].map(l=>'<a href="#'+l.toLowerCase()+'" data-route="'+l.toLowerCase()+'"'+(l===active?' class="active" aria-current="page"':'')+'>'+l+'</a>').join('')+btn('Book a Shoot','book')+'<button class="menu-dismiss" data-action="menu-close" type="button">Close menu</button></nav></header>';
const bubble=()=>'<div class="bubble">'+btn('Book a Shoot','book')+'</div>';
const pauseIcon=()=>icon(paused?'play':'pause');
const pauseBtn=()=>'<button class="pause '+(paused?'playing':'')+'" data-action="pause" aria-label="'+(paused?'Play slideshow':'Pause slideshow')+'" style="background:#f6fbff;color:#102b55;border-color:#cbddeb">'+pauseIcon()+'</button>';
function locationTreatment(){if(la==='b'){const group='<span><b>LA</b> LOS ANGELES PHOTOGRAPHY <i>•</i> SPORTS <i>•</i> PORTRAITS & EVENTS <i>•</i></span>';return '<div class="la-ribbon" aria-label="Los Angeles photography"><div class="ribbon-anchor" aria-hidden="true">LA</div><div class="ribbon-track"><div class="ticker" aria-hidden="true">'+group.repeat(6)+'</div></div></div>'}if(la==='c')return '<div class="la-watermark" aria-hidden="true">LA</div>';return ''}
function locationTag(){return la==='a'?'<div class="la-badge"><b>LA</b><small>LOS ANGELES PHOTOGRAPHY</small></div>':la==='c'?'<div class="la-tag"><b>LA</b> LOS ANGELES PHOTOGRAPHY</div>':'<div class="eyebrow">Capture every moment</div>'}
function heroProgressMeta(){
 return '<div class="hero-segments" role="group" aria-label="Choose hero photograph">'+heroPhotos.map((_,i)=>'<button type="button" class="hero-segment-button" data-hero-slide="'+i+'" aria-label="Show hero photograph '+(i+1)+' of '+heroPhotos.length+'" aria-pressed="'+(i===heroIndex)+'"><span class="hero-segment '+(i<heroIndex?'done':i===heroIndex?'active':'')+'" aria-hidden="true"></span></button>').join('')+'</div>';
}
function syncHeroProgress(){
 const bar=document.querySelector('.hero-segments');if(!bar)return;
 bar.querySelectorAll('.hero-segment-button').forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===heroIndex));const el=b.querySelector('.hero-segment');el.classList.toggle('done',i<heroIndex);el.classList.toggle('active',i===heroIndex)});
}
function heroCollectionIndex(){return Math.max(0,data.findIndex(d=>d.photos.includes(heroPhotos[heroIndex])))}
// V79 hero camera: the original brand art remains untouched; animated iris is a clipped overlay.
const heroLayout=!publicSite&&['a','b','c'].includes(q.get('hero-layout'))?q.get('hero-layout'):'c';
// Six curved blades tessellate the annulus between the circular outer rim
// and a rotating hexagonal aperture. A zero-radius opening means full closure.
const irisPaint=['#30343a','#363b42','#2b3037','#343941','#292e35','#353a40'];
function irisPaths(closed){
 const k=Math.max(0,Math.min(1,closed)),r=36*(1-k),R=47,step=Math.PI/3;
 const pt=(rad,ang)=>[90+rad*Math.cos(ang),99+rad*Math.sin(ang)].map(n=>n.toFixed(3)).join(' ');
 const a=i=>-Math.PI/2+i*step;
 const inner=i=>pt(r,a(i)-.25-.52*k);
 const outer=i=>pt(R,a(i));
 const curve=i=>pt(22+r*.39,a(i)-.64);
 return Array.from({length:6},(_,i)=>{
  const j=(i+1)%6;
  return 'M '+inner(i)+' L '+inner(j)+' Q '+curve(j)+' '+outer(j)+' A 47 47 0 0 0 '+outer(i)+' Q '+curve(i)+' '+inner(i)+' Z';
 });
}
function irisClosedAt(t){
 const ease=x=>x*x*(3-2*x);
 if(t<.40)return ease(t/.40);
 if(t<=.58)return 1;
 return 1-ease(Math.min(1,(t-.58)/.42));
}
function heroCamera(place){
 const blades=irisPaths(0).map((d,i)=>'<path class="camera-blade" fill="'+irisPaint[i]+'" stroke="#13171c" stroke-opacity=".68" stroke-width=".40" stroke-linejoin="round" d="'+d+'"/>').join('');
 return '<button type="button" class="hero-camera hero-camera-'+place+'" data-action="camera-shutter" aria-label="Trigger camera shutter"><span class="camera-mark"><img src="assets/logo-outlined.svg" alt="" draggable="false"><svg class="camera-overlay" viewBox="0 0 180 180" aria-hidden="true"><defs><clipPath id="camera-iris-'+place+'"><circle cx="90" cy="99" r="28"/></clipPath><radialGradient id="camera-glint-'+place+'"><stop stop-color="#fff"/><stop offset=".28" stop-color="#eefbff" stop-opacity=".85"/><stop offset="1" stop-color="#eefbff" stop-opacity="0"/></radialGradient></defs><g class="camera-iris" clip-path="url(#camera-iris-'+place+')">'+blades+'</g><circle class="camera-flash" cx="134.5" cy="73" r="44" fill="url(#camera-glint-'+place+')"/><circle class="camera-lens-glint" cx="90" cy="99" r="25" fill="#e8f8ff"/></svg></span></button>';
}
function playCameraShutter(el){
 if(el.classList.contains('camera-capturing'))return;
 el.classList.add('camera-capturing');
 const paths=Array.from(el.querySelectorAll('.camera-blade'));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced){setTimeout(()=>el.classList.remove('camera-capturing'),180);return}
 const D=620,start=performance.now();
 const draw=k=>{irisPaths(k).forEach((d,i)=>paths[i].setAttribute('d',d));el.dataset.aperture=String(Math.round((1-k)*100));};
 const frame=now=>{
  if(!el.isConnected)return;
  const t=Math.min(1,(now-start)/D);
  draw(irisClosedAt(t));
  if(t<1)requestAnimationFrame(frame);
  else{draw(0);el.classList.remove('camera-capturing');}
 };
 draw(0);
 requestAnimationFrame(frame);
}
function home(){return nav('Home')+'<main class="hero" data-hero-layout="'+heroLayout+'"><button type="button" class="hero-media" data-action="hero-photo" aria-label="Explore '+safe(data[heroCollectionIndex()].name)+' photography">'+im(heroPhotos[heroIndex],'','Featured photography','hero')+'</button>'+heroCamera('top')+'<div class="hero-copy">'+heroCamera('inline')+'<h1>SWERBZSHOTZ <em>CAPTURE EVERY MOMENT.</em></h1><div class="hero-actions"><svg class="hero-action-art" viewBox="0 0 360 54" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><linearGradient id="hero-glass-one" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eafaff"/><stop offset=".43" stop-color="#c0e6fa"/><stop offset="1" stop-color="#a0d0ed"/></linearGradient><linearGradient id="hero-glass-two" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d0efff"/><stop offset=".43" stop-color="#a9d7f2"/><stop offset="1" stop-color="#83b9df"/></linearGradient><linearGradient id="hero-shine" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".47" stop-color="#fff" stop-opacity=".51"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="hero-depth-gradient" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#48759b"/><stop offset="1" stop-color="#173754"/></linearGradient><clipPath id="hero-action-clip-first"><path d="M14 1 H200 Q209 1 205 10 L189 45 Q186 53 178 53 H14 Q1 53 1 40 V14 Q1 1 14 1 Z"/></clipPath><clipPath id="hero-action-clip-second"><path d="M236 1 H346 Q359 1 359 14 V40 Q359 53 346 53 H217 Q209 53 213 44 L229 9 Q232 1 236 1 Z"/></clipPath></defs><path class="hero-underglow hero-underglow-first" d="M14 1 H200 Q209 1 205 10 L189 45 Q186 53 178 53 H14 Q1 53 1 40 V14 Q1 1 14 1 Z" fill="#88d6ff"/><path class="hero-underglow hero-underglow-second" d="M236 1 H346 Q359 1 359 14 V40 Q359 53 346 53 H217 Q209 53 213 44 L229 9 Q232 1 236 1 Z" fill="#88d6ff"/><path class="hero-action-depth hero-action-depth-first" d="M14 1 H200 Q209 1 205 10 L189 45 Q186 53 178 53 H14 Q1 53 1 40 V14 Q1 1 14 1 Z" fill="url(#hero-depth-gradient)"/><path class="hero-action-depth hero-action-depth-second" d="M236 1 H346 Q359 1 359 14 V40 Q359 53 346 53 H217 Q209 53 213 44 L229 9 Q232 1 236 1 Z" fill="url(#hero-depth-gradient)"/><path class="hero-action-first" d="M14 1 H200 Q209 1 205 10 L189 45 Q186 53 178 53 H14 Q1 53 1 40 V14 Q1 1 14 1 Z" fill="url(#hero-glass-one)" stroke="#e7f7ff" stroke-width="1.2"/><path class="hero-action-second" d="M236 1 H346 Q359 1 359 14 V40 Q359 53 346 53 H217 Q209 53 213 44 L229 9 Q232 1 236 1 Z" fill="url(#hero-glass-two)" stroke="#e7f7ff" stroke-width="1.2"/><g class="hero-action-sheen-first" clip-path="url(#hero-action-clip-first)"><rect class="hero-action-sheen" x="-80" y="-8" width="78" height="70" fill="url(#hero-shine)"/></g><g class="hero-action-sheen-second" clip-path="url(#hero-action-clip-second)"><rect class="hero-action-sheen" x="132" y="-8" width="78" height="70" fill="url(#hero-shine)"/></g></svg>'+btn('Explore Gallery','gallery')+btn('Book a Shoot','book',true)+'</div></div><div class="hero-foot">'+heroProgressMeta()+pauseBtn()+'</div></main>'}
function gallery(){return nav('Gallery')+'<main class="page"><div class="page-heading"><div><div class="eyebrow">Photo collections</div><h1 class="headline">EXPLORE THE <span class="title-accent">GALLERY.</span></h1><p class="sub">Choose a collection and step inside.</p></div><span class="gallery-motion-access">'+pauseBtn()+'<span class="motion-label">'+(paused?'Play':'Pause')+'</span></span></div><div class="grid">'+data.map((d,i)=>'<a href="#cover-'+i+'" data-cat="'+i+'" class="tile" aria-label="Explore '+safe(d.name)+'"><div class="media">'+im(d.photos[tileIndex[i]],'current',d.name+' photography','tile',i>0)+'</div><span class="go" aria-hidden="true">'+icon('photo-stack')+'</span><div class="tile-content"><h2>'+safe(d.name)+'</h2><p>'+safe(d.desc)+'</p></div>'+bentoDots(i,tileIndex[i])+'</a>').join('')+'</div><div class="page-note">Every collection contains handpicked highlights.</div></main>'+bubble()}

let flowVirtual=0,flowMoving=false,flowQueue=null,flowToken=0;
const modulo=(v,n)=>((v%n)+n)%n;
const flowClass=slot=>slot===0?'center':slot===-1?'left':slot===1?'right':slot===-2?'far-left':slot===2?'far-right':slot<0?'off-left':'off-right';
const photoRatios={"sport-1":1.5,"sport-2":1.5,"sport-4":1.5,"sport-6":1.5,"sport-7":1.5,"sport-8":1.5,"sport-9":1.5,"sport-11":1.5,"sport-12":1.5,"sport-15":1.5,"sport-19":1.5,"p01":1.496296,"p02":0.668317,"p03":0.668317,"p04":1.496296,"p05":0.668317,"p14":1.496296,"p15":0.668317,"p06":0.668317,"p07":0.668317,"p08":0.668317,"p09":0.668317,"p10":1.496296,"p11":1.496296,"p12":0.668317,"p13":1.496296,"g01":0.668317,"g02":0.668317,"g03":1.496296,"g04":1.496296,"g05":0.668317,"g06":0.5625,"g07":0.668317,"g08":0.668317,"g09":0.668317,"g10":0.668317,"g11":0.668317,"g12":0.668317,"g13":0.668317,"g14":1.777778,"g15":1.496296,"g16":0.571094,"g17":0.668333,"g18":0.668333,"g19":1.496259,"e01":0.668317,"e02":0.668317,"e03":0.668317,"e04":1.496296,"e05":0.668317,"e06":1.496296,"e07":1.496296,"e08":0.668317,"e09":1.496296,"e10":1.496296,"e11":0.668317,"e12":0.723881,"e13":1.496296,"e14":0.668317,"e15":0.668317,"w01":1.31535,"w02":1.298034,"w03":1.777778,"w04":1.777778,"w05":1.777778,"w06":1.496296,"w07":1.496296,"w08":1.496296,"w09":1.496296,"w10":0.75,"w11":0.75,"w12":1.776236,"w13":1.776236,"w15":1.452716,"w16":1.499023,"nature-antelope":1.930254,"nature-rhino-reflection":1.499634,"nature-cheetah":1.499634,"nature-meerkat":0.760254,"nature-elephant":1.403978,"nature-eagle-profile":1.05064,"nature-eagle-perched":0.819336,"nature-pigeons-carving":1.500366,"nature-flamingo-flock":0.66683,"nature-flamingo-portrait":0.619141,"nature-longtail-bird":0.666504,"nature-vulture":1.37542,"d01":1.496296,"d02":1.496296,"d03":0.668317,"d04":1.496296,"d05":1.496296,"d06":1.496296,"d07":1.496296,"d08":0.954037,"d09":1.496296,"d10":1.496296,"d11":1.496296,"l01":1.496296,"l02":0.563,"l03":2.0,"l04":1.776199,"l05":1.777778,"l06":1.777778,"l07":1.777778,"l08":1.496296,"l09":1.241249,"l10":1.496296,"l11":0.668317,"l12":1.496296,"x01":1.496585,"x02":1.386856,"x03":1.306383};

function flowBounds(){
 const mobile=innerWidth<=700,host=document.querySelector('.flow');
 const hostWidth=host?.clientWidth||Math.min(1680,innerWidth-(mobile?30:64));
 const stageHeight=host?.clientHeight||(mobile?360:590);
 const heightMax=Math.max(100,stageHeight*(mobile?.70:.76)-8);
 const widthMax=mobile?Math.min(400,hostWidth*.94):Math.min(900,hostWidth*.58);
 return {mobile,hostWidth,heightMax,widthMax};
}
function frameDims(v,b=flowBounds()){
 const keys=data[category].photos,key=keys[modulo(v,keys.length)];
 const ratio=photoRatios[key]||1.5;
 const h=Math.min(b.heightMax,b.widthMax/ratio),w=h*ratio;
 return {w,h,ratio};
}
function sideShape(d,b){
 return {scale:d===0?1:d===1?(b.mobile?.86:.89):d===2?.81:.75,
  depth:d===0?0:d===1?-85:d===2?-145:-210,
  angle:d===0?0:b.mobile?38:48};
}
function flowStyle(slot,v,b=flowBounds()){
 const d=Math.abs(slot),side=Math.sign(slot),size=frameDims(v,b),centerV=v-slot;
 const shape=sideShape(d,b);
 const projected=(v,n)=>{const p=sideShape(n,b);return frameDims(v,b).w*p.scale*Math.cos(p.angle*Math.PI/180)*(n===0?1:.95)};
 let offset=0;
 if(d){
   const base=frameDims(centerV,b).w,near=projected(centerV+side,1);
   const overlap=Math.min(base,near)*(b.mobile?.30:.07);
   offset=base/2+near/2-overlap;
   if(!b.mobile)offset=Math.max(offset,b.hostWidth*.23);
   if(d>=2){const far=projected(centerV+side*2,2);offset+=(near+far)*.27+8}
   if(d>=3)offset+=(projected(centerV+side*2,2)+projected(v,3))*.35+32;
 }
 const bright=d===0?1:d===1?.86:.72;
 return {shift:(side*offset).toFixed(2)+'px',angle:(d?-side*shape.angle:0)+'deg',scale:shape.scale,depth:shape.depth+'px',bright,opacity:d<=1?1:d===2?(b.mobile?.32:.78):0,z:d===0?11:d===1?7:d===2?4:1,w:size.w.toFixed(2)+'px',h:size.h.toFixed(2)+'px'};
}
function setFlowSlot(el,slot,b=flowBounds()){
 const p=flowStyle(slot,Number(el.dataset.vslot),b);el.className='photo '+flowClass(slot);el.style.setProperty('--frame-w',p.w);el.style.setProperty('--frame-h',p.h);
 for(const k of ['shift','angle','scale','depth','bright','opacity'])el.style.setProperty('--flow-'+k,p[k]);el.style.zIndex=p.z;
 if(Math.abs(slot)<=1){el.setAttribute('role','button');el.tabIndex=0;el.dataset.action=slot===0?'expand':slot===-1?'prev':'next';el.setAttribute('aria-label',slot===0?'Expand photograph':slot===-1?'Previous photograph':'Next photograph');el.removeAttribute('aria-hidden')}
 else{el.removeAttribute('data-action');el.tabIndex=-1;el.setAttribute('aria-hidden','true');el.removeAttribute('role');el.removeAttribute('aria-label')}
}
function virtualPhoto(v,slot,b=flowBounds()){
 const n=data[category].photos.length,f=data[category].photos[modulo(v,n)],temp=document.createElement('div');temp.className='photo';temp.dataset.vslot=String(v);temp.dataset.photoKey=f;temp.innerHTML=im(f,'main',data[category].name+' photograph','thumb')+im(f,'mirror','','thumb')+'<span class="photo-expand-hint" aria-hidden="true">'+icon('focus-box')+'</span>';setFlowSlot(temp,slot,b);return temp;
}
function hydrateFlow(host){
 if(!host?.isConnected)return;const visible=[...host.querySelectorAll('[data-vslot]')].sort((a,b)=>Math.abs(Number(a.dataset.vslot)-flowVirtual)-Math.abs(Number(b.dataset.vslot)-flowVirtual));
 for(const el of visible){const slot=Math.abs(Number(el.dataset.vslot)-flowVirtual);if(slot>1)continue;const desired=displaySrc(el.dataset.photoKey,slot===0?'flow':'flow-side');if(el.dataset.requested===desired)continue;
  el.dataset.requested=desired;const pending=new Image();pending.decoding='async';pending.fetchPriority=slot===0?'high':'low';pending.src=desired;
  pending.decode().then(()=>{if(el.isConnected&&el.dataset.requested===desired)el.querySelectorAll('img').forEach(img=>{img.src=desired})}).catch(()=>{if(el.dataset.requested===desired)delete el.dataset.requested});
 }
}
function flowHtml(){
 flowVirtual=flowIndex;flowMoving=false;flowQueue=null;flowToken++;
 const out=[],bounds=flowBounds();for(let i=-2;i<=2;i++)out.push(virtualPhoto(flowVirtual+i,i,bounds).outerHTML);
 return out.join('')+'<button class="edge prev" data-action="prev" aria-label="Previous image">'+icon('crescent-left')+'</button><button class="edge next" data-action="next" aria-label="Next image">'+icon('crescent-right')+'</button>';
}
function alignFlowArrows(){ /* CSS anchors stay invariant while photos move. */ }
function layoutCoverStage(){
 const host=document.querySelector('.flow'),first=document.querySelector('.contact-grid button');
 if(!host||!first)return;
 const mobile=innerWidth<=700,peek=mobile?40:45;
 const chrome=first.getBoundingClientRect().top+scrollY-host.clientHeight;
 const stage=Math.max(mobile?155:170,Math.min(mobile?620:880,innerHeight-chrome-peek));
 host.style.setProperty('--stage-height',stage.toFixed(1)+'px');
 const bounds=flowBounds();host.querySelectorAll('[data-vslot]').forEach(el=>setFlowSlot(el,Number(el.dataset.vslot)-flowVirtual,bounds));hydrateFlow(host);
}
window.addEventListener('resize',()=>{if(document.querySelector('.flow')&&!flowMoving)layoutCoverStage()});
function flowMeta(){
 const n=data[category].photos.length,pos=flowIndex%n+1,percent=Math.round(pos/n*100);
 return '<div class="flow-progress" role="progressbar" aria-label="Collection progress" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+pos+'" aria-valuetext="Photo '+pos+' of '+n+'" data-position="'+pos+'" data-full="'+(pos===n)+'" data-past-half="'+(percent>=52)+'" style="--flow-progress:'+(pos/n*100)+'%"><span class="fill"></span></div>';
}
function syncFlowProgress(){
 const meta=document.querySelector('.flow-meta');if(!meta)return;
 const bar=meta.querySelector('.flow-progress');if(!bar){meta.innerHTML=flowMeta();return}
 const n=data[category].photos.length,pos=flowIndex%n+1,old=Number(bar.dataset.position),pct=Math.round(pos/n*100);
 const reset=(old===n&&pos===1)||(old===1&&pos===n);
 if(reset){bar.classList.add('resetting');bar.offsetWidth}
 bar.style.setProperty('--flow-progress',(pos/n*100)+'%');
 bar.dataset.position=String(pos);bar.dataset.full=String(pos===n);bar.dataset.pastHalf=String(pct>=52);
 bar.setAttribute('aria-valuenow',String(pos));bar.setAttribute('aria-valuemax',String(n));bar.setAttribute('aria-valuetext','Photo '+pos+' of '+n);

 if(reset){bar.offsetWidth;requestAnimationFrame(()=>bar.classList.remove('resetting'))}
}
const thumbPosition={"p02":"50% 30%","p03":"50% 30%","p05":"50% 30%","p15":"50% 30%","p06":"50% 30%","p07":"50% 30%","p08":"50% 30%","p09":"50% 30%","p12":"50% 30%","g01":"50% 30%","g02":"50% 30%","g05":"50% 30%","g06":"50% 30%","g07":"50% 30%","g08":"50% 30%","g09":"50% 30%","g10":"50% 30%","g11":"50% 30%","g12":"50% 30%","g13":"50% 30%","g16":"50% 30%","g17":"50% 30%","g18":"50% 30%","e01":"50% 30%","e02":"50% 30%","e03":"50% 30%","e05":"50% 30%","e08":"50% 30%","e11":"50% 30%","e12":"50% 30%","e14":"50% 30%","e15":"50% 30%","w10":"50% 30%","w11":"50% 30%","w14":"50% 30%","nature-meerkat":"50% 30%","nature-eagle-profile":"50% 12%","nature-eagle-perched":"50% 28%","nature-flamingo-flock":"50% 30%","nature-flamingo-portrait":"50% 30%","nature-longtail-bird":"50% 27%","d03":"50% 30%","d08":"50% 30%","l02":"50% 30%","l11":"50% 30%"};
function thumbs(start,count){return data[category].photos.slice(start,start+count).map((f,offset)=>{const i=start+offset;return '<button type="button" data-index="'+i+'" aria-label="View image '+(i+1)+(photoAlt[f]?': '+safe(photoAlt[f]):'')+'" aria-pressed="'+(i===flowIndex?'true':'false')+'"><img class="'+(i===flowIndex?'active':'')+'" src="'+thumbSrc(f)+'" style="object-position:'+(thumbPosition[f]||'50% 50%')+'" loading="lazy" decoding="async" alt=""></button>'}).join('')}
function groupedThumbs(){let start=0;const groups=collectionGroups[category];return groups.map(g=>{const offset=start;start+=g.count;const cols=Math.min(g.count,6);return '<section class="photo-subgroup" aria-label="'+safe(g.label)+'">'+(groups.length>1?'<div class="subgroup-heading"><h3>'+safe(g.label)+'</h3><span>'+g.count+' photos</span></div>':'')+'<div class="thumbnails contact-grid" style="--contact-cols:'+cols+';--contact-width:'+cols*204+'px">'+thumbs(offset,g.count)+'</div></section>'}).join('')}

function titleMarkup(title,cat){const endings=['SPORTS PHOTOGRAPHY.','COUPLES.','EVENTS.','MACRO.','CITYSCAPES.'];const end=endings[cat];if(!title.endsWith(end))return safe(title);return safe(title.slice(0,-end.length))+'<span class="title-accent">'+safe(end)+'</span>'}
function cover(){const d=data[category],sports=category===0,label=sports?'Request Sports Coverage':'Book a Shoot',action=sports?'sports-book':'category-book';return nav('Gallery')+'<main class="page cover-page"><a href="#gallery" data-route="gallery" class="back">'+icon('arrow-left')+'<span>All collections</span></a><div class="cover-title"><div><h1 class="headline">' + titleMarkup(d.title,category) + '</h1></div>'+btn(label,action)+'</div><div class="categories collection-selector" role="group" aria-label="Photography collections" style="--selector-index:'+category+'"><span class="selector-thumb" aria-hidden="true"></span>'+data.map((x,i)=>'<button class="chip '+(i===category?'active':'')+'" data-cat="'+i+'" aria-pressed="'+(i===category)+'" aria-label="'+safe(x.name)+'"><span class="category-full">'+safe(i===2?'Events':x.name)+'</span>'+catIcon(i)+'<span class="category-short" aria-hidden="true">'+['Sports','Portraits','Events','Nature','Landscape'][i]+'</span></button>').join('')+'</div><div class="flow" aria-label="Photo carousel">'+flowHtml()+'</div><div class="flow-meta" aria-live="polite">'+flowMeta()+'</div><section class="collection-contact" aria-label="All photographs"><div class="collection-contact-heading"><h2>ALL PHOTOS</h2><span>'+data[category].photos.length+' photographs</span></div>'+groupedThumbs()+'</section></main>'}
const faqs=[['What types of photography do you offer?','Sports, portraits, couples, graduations and event photography. Browse the collections or inquire about a custom shoot.'],['Can you cover a college or team sporting event?','Send the event date, organization and venue to discuss availability.'],['How do I request a quote?','Use the Book a Shoot button and share a few details. Erben will follow up.'],['How do I reserve my date?','Your date is confirmed directly with Erben after availability and coverage are agreed.'],['How will I receive my photos?','Ask Erben about the delivery format that works for your project.'],['What is the photo delivery turnaround?','Delivery timing depends on the project and will be confirmed before your shoot.'],['Do you require a deposit to book?','A deposit may be required to reserve your date and time. Ask Erben about the balance and payment details.'],['What happens if I need to reschedule?','Reach out as soon as possible to work together on the next available date.'],['What is included in a photography session?','Shoot time, posing or direction as needed, professionally edited photos, and a private gallery or delivery link.']];
function toggleFaq(el){
 const card=el.closest('.faq'),open=el.getAttribute('aria-expanded')!=='true';
 // Update the whole accordion together, so closing and opening travel as one coordinated motion.
 for(const other of card.closest('.faq-col').querySelectorAll('.faq')){
  const button=other.querySelector('h3 button'),answer=other.querySelector('.faq-answer'),next=(other===card&&open);
  if(button.getAttribute('aria-expanded')===String(next))continue;
  button.setAttribute('aria-expanded',String(next));other.dataset.open=String(next);answer.setAttribute('aria-hidden',String(!next));answer.inert=!next;
 }
}
function faq(){return nav('FAQ')+'<main class="page"><div class="eyebrow">Before your shoot</div><h1 class="headline">FREQUENTLY ASKED <span class="title-accent">QUESTIONS.</span></h1><p class="sub">Answers to the things clients want to know before getting in touch.</p><div class="faq-grid"><div class="faq-col">'+faqs.map(([question,answer],i)=>'<article class="faq" data-open="'+(i===0)+'"><h3><button id="faq-question-'+i+'" aria-controls="faq-answer-'+i+'" aria-expanded="'+(i===0)+'" data-action="faq">'+safe(question)+'<span class="faq-icon" aria-hidden="true"><svg class="ss-icon faq-morph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 12H18"/><path class="faq-vertical" d="M12 6V18"/></svg></span></button></h3><div class="faq-answer" id="faq-answer-'+i+'" role="region" aria-labelledby="faq-question-'+i+'" aria-hidden="'+(i!==0)+'" '+(i===0?'':'inert')+'><div class="faq-answer-inner"><p>'+safe(answer)+'</p></div></div></article>').join('')+'</div><aside class="aside"><h2>WHAT HAPPENS NEXT.</h2>'+[['Send an inquiry','Tell us what you’re looking for.'],['Confirm the details','Availability, coverage, quote and delivery expectations.'],['Enjoy your shoot','Erben will confirm your photo delivery timing before booking.']].map(([h,p],i)=>'<div class="step"><span class="num">0'+(i+1)+'</span><div><h3>'+h+'</h3><p>'+p+'</p></div></div>').join('')+btn('Book a Shoot','book')+'<div class="page-note">Questions? Email swerbz420@gmail.com</div></aside></div></main>'}
function about(){return nav('About')+'<main class="page about-page"><div class="about-grid"><div class="about-copy"><div class="eyebrow">About SwerbzShotz</div><h1 class="headline">MOMENTS WORTH<br><span class="title-accent">KEEPING.</span></h1><p class="sub">Los Angeles photography for sports, portraits, couples, graduations and events. Authentic moments, a thoughtful eye and polished edits.</p><div class="trust"><span>Los Angeles based</span><span>Sports &amp; events</span><span>Edited photo galleries</span></div><div class="contacts">'+btn('Get in Touch','book')+'<a class="contact-small" href="mailto:swerbz420@gmail.com">swerbz420@gmail.com</a><a class="contact-small" href="https://www.instagram.com/swerbz2408/" target="_blank" rel="noopener noreferrer" aria-label="SwerbzShotz on Instagram">@swerbz2408</a></div></div><div class="about-photo">'+im('about-car','large','Classic Chevrolet photographed from the side','about')+im('d01','small','Pink flower close-up','about')+'</div></div></main>'}
let inquiryAnchor=null, inquiryOpen=false, inquiryMotion=[];
function inquiry(anchor,mode='general'){if(inquiryOpen)return;rememberUiHistory();if(document.querySelector('.menu-panel.open')){closeMobileMenu();replaceNextRoute=true;anchor=document.querySelector('.menu')||anchor;} inquiryOpen=true;inquiryAnchor=anchor||document.querySelector('.bubble .btn')||document.querySelector('[data-action=book]'); const sports=mode==='sports'&&route==='cover'&&category===0;const chosen=sports?0:mode==='category'&&route==='cover'?category:-1;const html='<div class="overlay" data-action="close"></div><aside class="panel" role="dialog" aria-modal="true" aria-labelledby="form-title"><button class="close" data-action="close" aria-label="Close inquiry">'+icon('close')+'</button><div class="eyebrow">Let’s connect</div><h2 id="form-title">'+(sports?'REQUEST SPORTS COVERAGE.':'LET’S PLAN YOUR SHOOT.')+'</h2><p class="intro">Tell us what you have in mind.</p><form id="inquiry-form" data-clarity-mask="true"><label class="label" for="type">Photography type</label><select id="type" class="field" required '+(sports?'aria-label="Sports photography"':'')+'>'+(sports?'<option selected>Sports</option>':'<option value="" disabled '+(chosen<0?'selected':'')+'>Choose photography type</option>'+data.map((d,i)=>'<option '+(i===chosen?'selected':'')+'>'+safe(d.name)+'</option>').join('')+'<option>Other</option>')+'</select><div id="org-field" '+(!sports?'hidden style="display:none"':'')+'><label class="label" for="org">Who are you booking for?</label><select id="org" class="field"><option>College / athletic department</option><option>Team / league</option><option>Individual athlete</option><option>Event organizer</option><option>Other</option></select></div><div class="row"><div><label class="label" for="name">Your name</label><input id="name" class="field" placeholder="Full name" autocomplete="name" required></div><div><label class="label" for="email">Email</label><input id="email" class="field" type="email" placeholder="Email address" autocomplete="email" required></div></div><label class="label" for="date">Event date (optional)</label><input id="date" class="field" type="date"><label class="label" for="details">Venue or details (optional)</label><textarea id="details" class="field" placeholder="Tell us a little about the event…"></textarea><button class="btn send" type="submit">Send Inquiry</button><div class="note"><strong>What happens next?</strong><br>Erben reviews your request, confirms availability and discusses a custom quote. No commitment yet.'+(publicSite?'':'<br><strong>Test mode:</strong> no message is sent.')+'</div><a class="alt" href="mailto:swerbz420@gmail.com">Prefer email? swerbz420@gmail.com</a></form><div class="mobile-inquiry-actions"><button class="btn secondary" type="button" data-action="close">Close</button><button class="btn" type="submit" form="inquiry-form">Send Inquiry</button></div></aside>';app.insertAdjacentHTML('beforeend',html);prepareInquirySheet();animateInquiry(true);pushUiHistory('inquiry',mode);const type=document.querySelector('#type'),org=document.querySelector('#org-field');const check=()=>{org.hidden=!sports;org.style.display=org.hidden?'none':''};type.addEventListener('change',check);check();const form=document.querySelector('#inquiry-form');if(publicSite){form.method='POST';form.action=bookingEndpoint}
 let started=false,submitting=false;
 const trackStart=()=>{if(!started){started=true;analyticsEvent('booking_form_start')}};
 form.addEventListener('input',trackStart);form.addEventListener('change',trackStart);
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(submitting||!form.reportValidity())return;trackStart();
  const footer=document.querySelector('.mobile-inquiry-actions');
  const confirm=()=>{if(!form.isConnected)return;form.innerHTML='<div class="note" role="status"><strong>'+ (publicSite?'Inquiry received.':'Test complete.')+'</strong><br>'+(publicSite?'Thank you. Erben will review your details and contact you to confirm availability.':'Nothing was sent.')+'</div>'+btn('Done','close');if(footer)footer.innerHTML='<button type="button" class="btn" data-action="close">Done</button>'};
  if(!publicSite){confirm();return}
  submitting=true;const submits=[...form.querySelectorAll('[type=submit]'),...document.querySelectorAll('[form=inquiry-form][type=submit]')];submits.forEach(b=>{b.disabled=true;b.textContent='Sending…'});
  form.querySelector('.inquiry-error')?.remove();
  const fd=new FormData();fd.set('_subject','New Booking Request | SwerbzShotz');fd.set('Full Name',form.querySelector('#name').value.trim());fd.set('email',form.querySelector('#email').value.trim());fd.set('Session Type',form.querySelector('#type').value);fd.set('Preferred Contact Method','Email');
  const date=form.querySelector('#date').value,details=form.querySelector('#details').value.trim();if(date)fd.set('Preferred Date/Time',date);if(details)fd.set('Shoot Notes',details);if(sports)fd.set('Organization Type',form.querySelector('#org').value);
  try{
   const response=await fetch(bookingEndpoint,{method:'POST',headers:{Accept:'application/json'},body:fd,signal:AbortSignal.timeout(15000)});
   if(!response.ok)throw new Error('Booking response '+response.status);
   analyticsEvent('booking_form_submit');confirm();
  }catch(error){if(form.isConnected){const message=document.createElement('p');message.className='note inquiry-error';message.setAttribute('role','alert');message.textContent='We could not confirm your inquiry. Please try again or email Erben directly.';form.append(message);submits.forEach(b=>{b.disabled=false;b.textContent='Send Inquiry'})}}
  finally{submitting=false}
 });}

// A short, compositor-friendly inquiry transition. Keep the mobile sheet readable from the first frame.
let inquiryClosing=false;
function animateInquiry(open,onDone){
 const panel=document.querySelector('.panel'),overlay=document.querySelector('.overlay'),anchor=inquiryAnchor;
 if(!panel||!overlay||(!open&&inquiryClosing))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,mobile=matchMedia('(max-width:700px)').matches;
 inquiryMotion.forEach(m=>m.cancel());inquiryMotion=[];inquiryClosing=!open;
 if(open)stopTimers();
 const end=panel.getBoundingClientRect();
 // Use the exact Gallery/FAQ floating bubble geometry on the desktop hero,
 // while holding the real hero button as the focus and fade target.
 let start=anchor?.getBoundingClientRect()||{left:innerWidth-160,top:innerHeight-60,width:145,height:45};
 if(!mobile&&anchor?.closest('.hero-actions')){
  const probe=document.createElement('div');
  probe.className='bubble';probe.inert=true;probe.setAttribute('aria-hidden','true');
  probe.style.cssText='visibility:hidden;pointer-events:none;position:fixed';
  probe.innerHTML=btn('Book a Shoot','book');document.body.append(probe);
  start=probe.firstElementChild.getBoundingClientRect();probe.remove();
 }
 const from=mobile?'translate3d(0,24px,0) scale(.985)':'translate3d('+(start.left-end.left)+'px,'+(start.top-end.top)+'px,0) scale('+start.width/end.width+','+start.height/end.height+')';
 const duration=reduced?1:open?(mobile?190:240):150,easing='cubic-bezier(.18,.82,.24,1)';
 const opts={duration,easing,fill:'both'};
 if(anchor)anchor.classList.add('glass-inquiry-launch');
 const settled={transform:'none',opacity:1},staged={transform:from,opacity:mobile?.88:.72};
 const animation=panel.animate(open?[staged,settled]:[settled,staged],opts);
 inquiryMotion.push(animation,overlay.animate(open?[{opacity:0},{opacity:1}]:[{opacity:1},{opacity:0}],{duration:reduced?1:Math.min(duration,130),easing:'ease-out',fill:'both'}));
 if(open){animation.finished.then(()=>{if(panel.isConnected&&!inquiryClosing){inquiryMotion.forEach(m=>m.cancel());inquiryMotion=[]}},()=>{});return}
 const done=()=>{if(!panel.isConnected)return;panel.remove();overlay.remove();releaseInquirySheet();anchor?.classList.remove('glass-inquiry-launch');inquiryOpen=false;inquiryClosing=false;inquiryAnchor=null;anchor?.focus({preventScroll:true});startTimers();onDone?.()};animation.finished.then(done,()=>{});setTimeout(done,duration+60);
}
let uiHistoryReady=false,uiRestoring=false,replaceNextRoute=false,inquiryScroll=null;
function uiSnapshot(modal=null,mode='general'){
 return {swerbz:true,route,category,flowIndex,heroIndex,scroll:photoLightboxScroll?.y??inquiryScroll?.y??window.scrollY,modal,mode};
}
function rememberUiHistory(){if(!uiHistoryReady||uiRestoring)return;try{history.replaceState(uiSnapshot(history.state?.modal||null,history.state?.mode||'general'),'')}catch{}}
function routeUrl(state){const url=new URL(location.href);url.searchParams.delete('page');url.searchParams.delete('cat');url.hash=state.modal==='inquiry'&&state.route==='home'?'booking':state.route==='cover'?'cover-'+state.category:state.route;return url.href}
function pushUiHistory(modal=null,mode='general'){if(!uiHistoryReady||uiRestoring)return;try{const state=uiSnapshot(modal,mode),url=routeUrl(state);if(replaceNextRoute){history.replaceState(state,'',url);replaceNextRoute=false}else history.pushState(state,'',url)}catch{replaceNextRoute=false}}
function closeMobileMenu(){const menu=document.querySelector('.menu-panel'),b=document.querySelector('.menu');if(!menu?.classList.contains('open'))return;menu.classList.remove('open');document.body.classList.remove('mobile-menu-open');b?.setAttribute('aria-expanded','false');b?.setAttribute('aria-label','Open menu')}
function openMobileMenu(){rememberUiHistory();const menu=document.querySelector('.menu-panel'),b=document.querySelector('.menu');if(!menu||!b)return;menu.classList.add('open');document.body.classList.add('mobile-menu-open');b.setAttribute('aria-expanded','true');b.setAttribute('aria-label','Close menu');pushUiHistory('menu');analyticsEvent('mobile_menu_open');if(b.matches(':focus-visible'))menu.querySelector('a')?.focus({preventScroll:true})}
function requestUiClose(){if(uiHistoryReady&&!uiRestoring&&history.state?.swerbz&&history.state.modal){if(history.state.modal==='inquiry'&&document.querySelector('.panel')){animateInquiry(false,()=>history.back());return}history.back();return}if(document.querySelector('.menu-panel.open'))closeMobileMenu();else closeModal()}
function prepareInquirySheet(){if(!matchMedia('(max-width:700px)').matches)return;inquiryScroll={y:window.scrollY};document.documentElement.classList.add('inquiry-sheet-open');document.body.style.setProperty('--inquiry-lock-top',(-inquiryScroll.y)+'px');[...app.children].forEach(el=>{if(!el.matches('.panel,.overlay'))el.inert=true});const panel=document.querySelector('.panel');panel?.querySelector('.mobile-inquiry-actions button')?.focus({preventScroll:true});resizeInquirySheet()}
function releaseInquirySheet(){if(!inquiryScroll)return;const saved=inquiryScroll;inquiryScroll=null;document.documentElement.classList.remove('inquiry-sheet-open');document.body.style.removeProperty('--inquiry-lock-top');[...app.children].forEach(el=>el.inert=false);window.scrollTo({top:saved.y,left:0,behavior:'instant'})}
function resizeInquirySheet(){const vv=window.visualViewport;if(!vv)return;document.documentElement.style.setProperty('--sheet-vh',vv.height+'px');document.documentElement.style.setProperty('--sheet-keyboard',Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px')}
window.visualViewport?.addEventListener('resize',resizeInquirySheet,{passive:true});
window.addEventListener('popstate',e=>{
 const state=e.state;if(!state?.swerbz)return;uiRestoring=true;replaceNextRoute=false;changingPage=false;
 const activePhoto=document.querySelector('.lightbox')?flowIndex:null;
 closePhotoLightbox();closeMobileMenu();
 const panel=document.querySelector('.panel');if(panel){inquiryMotion.forEach(m=>m.cancel());panel.remove();document.querySelector('.overlay')?.remove();releaseInquirySheet();inquiryAnchor?.classList.remove('glass-inquiry-launch');inquiryOpen=false;inquiryClosing=false;inquiryAnchor=null;startTimers()}
 if(route!==state.route||category!==state.category){route=state.route;category=state.category;flowIndex=state.flowIndex;heroIndex=state.heroIndex;render();window.scrollTo({top:state.scroll||0,behavior:'instant'})}
 else if(route==='cover'&&activePhoto!==null&&flowIndex!==activePhoto){selectGalleryPhoto(activePhoto)}
 else if(route==='cover'&&activePhoto===null&&state.flowIndex!==flowIndex){selectGalleryPhoto(state.flowIndex);window.scrollTo({top:state.scroll||0,behavior:'instant'})}
 if(state.modal==='photo'){openPhotoLightbox(document.querySelector('.flow .center'))}else if(state.modal==='menu'){openMobileMenu()}else if(state.modal==='inquiry'){inquiry(document.querySelector('.cover-title .btn')||document.querySelector('[data-action=book]'),state.mode)}
 uiRestoring=false;rememberUiHistory()
});
let photoLightboxScroll=null,photoLightboxAnchor=null;
function openPhotoLightbox(anchor){
 if(document.querySelector('.lightbox'))return;rememberUiHistory();
 photoLightboxScroll={x:window.scrollX,y:window.scrollY};photoLightboxAnchor=anchor;
 document.documentElement.classList.add('photo-lightbox-open');
 document.body.style.setProperty('--photo-lock-top',(-photoLightboxScroll.y)+'px');
 app.inert=true;
 document.body.insertAdjacentHTML('beforeend','<div class="lightbox" role="dialog" aria-modal="true" aria-label="Expanded photograph">'+im(data[category].photos[flowIndex],'','Expanded photograph')+'<button class="photo-close-desktop" type="button" data-action="close" aria-label="Close image">'+icon('close')+'</button><div class="viewer-mobile-controls"><button class="viewer-arrow" type="button" data-action="viewer-prev" aria-label="Previous photograph">'+icon('crescent-left')+'</button><button class="viewer-close" type="button" data-action="close" aria-label="Close expanded photograph">'+icon('close')+'</button><button class="viewer-arrow" type="button" data-action="viewer-next" aria-label="Next photograph">'+icon('crescent-right')+'</button></div></div>');
 const box=document.querySelector('.lightbox');box.addEventListener('click',e=>{if(e.target===box)requestUiClose()});
 box.addEventListener('keydown',e=>{const controls=[...box.querySelectorAll('button')].filter(x=>x.offsetWidth);if(e.key==='Tab'){e.preventDefault();let i=controls.indexOf(document.activeElement);controls[modulo(i+(e.shiftKey?-1:1),controls.length)]?.focus({preventScroll:true})}if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();changeViewerPhoto(e.key==='ArrowRight'?1:-1)}});
 let gesture=null,suppress=0;
 box.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary&&!e.target.closest('button'))gesture={id:e.pointerId,x:e.clientX,y:e.clientY}});
 box.addEventListener('pointercancel',()=>gesture=null);
 box.addEventListener('pointerup',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3){suppress=Date.now()+400;changeViewerPhoto(dx<0?1:-1)}else if(dy>65&&dy>Math.abs(dx)*1.3){suppress=Date.now()+400;requestUiClose()}});
 box.addEventListener('click',e=>{if(Date.now()<suppress){e.preventDefault();e.stopImmediatePropagation()}},true);
 (matchMedia('(max-width:700px)').matches?box.querySelector('.viewer-close'):box.querySelector('.photo-close-desktop'))?.focus({preventScroll:true});pushUiHistory('photo');
}
function changeViewerPhoto(delta){const box=document.querySelector('.lightbox');if(!box)return;const index=modulo(flowIndex+delta,data[category].photos.length);selectGalleryPhoto(index);const f=data[category].photos[index],im=box.querySelector('img');im.src=src(f);im.alt=photoAlt[f]||'Expanded photograph';if(!matchMedia('(prefers-reduced-motion: reduce)').matches)im.animate([{opacity:.4},{opacity:1}],{duration:200});rememberUiHistory()}
function closePhotoLightbox(){
 const box=document.querySelector('.lightbox');if(!box)return;
 box.remove();app.inert=false;document.documentElement.classList.remove('photo-lightbox-open');document.body.style.removeProperty('--photo-lock-top');
 const saved=photoLightboxScroll,anchor=photoLightboxAnchor;photoLightboxScroll=null;photoLightboxAnchor=null;
 if(saved)window.scrollTo({top:saved.y,left:saved.x,behavior:'instant'});
 if(anchor?.isConnected)anchor.focus({preventScroll:true});else document.querySelector('.flow .center')?.focus({preventScroll:true})
}
function closeModal(){
 const panel=document.querySelector('.panel');
 if(panel){animateInquiry(false)}else{inquiryOpen=false;inquiryAnchor?.classList.remove('glass-inquiry-launch');inquiryAnchor=null}
 closePhotoLightbox()
}

function stopTimers(){for(const id of timers)clearTimeout(id);timers=[]}
function schedule(fn,ms){const t=setTimeout(()=>{timers=timers.filter(x=>x!==t);fn()},ms);timers.push(t)}
// Prefetch just the next hero frame, after the active frame is ready; avoid fetching everything on initial navigation.
const heroWarmImages=new Map();
function warmHero(){if(route!=='home'||document.hidden||navigator.connection?.saveData)return;const key=heroPhotos[(heroIndex+1)%heroPhotos.length],url=displaySrc(key,'hero');if(heroWarmImages.has(url))return;const run=()=>{if(route!=='home'||document.hidden||heroWarmImages.has(url))return;const pending=new Image();pending.decoding='async';pending.fetchPriority='low';pending.src=url;heroWarmImages.set(url,pending);for(const k of heroWarmImages.keys())if(k!==url)heroWarmImages.delete(k)};const current=document.querySelector('.hero-media img:last-child');if(current&&!current.complete){current.addEventListener('load',()=>{'requestIdleCallback'in window?requestIdleCallback(run,{timeout:1500}):setTimeout(run,200)},{once:true});return}if('requestIdleCallback'in window)requestIdleCallback(run,{timeout:1500});else setTimeout(run,200)}
function startTimers(){
 stopTimers();if(inquiryOpen||paused||document.hidden)return;if(route==='home')warmHero();
 if(route==='gallery'){
   const start=performance.now();const due=cadence.map(c=>start+c.first);let lastStart=-Infinity;
   const tick=()=>{
     if(route!=='gallery'||paused||document.hidden)return;
     const now=performance.now(), i=due.indexOf(Math.min(...due)), gap=Math.max(0,1100-(now-lastStart));
     const delay=Math.max(due[i]-now,gap);
     if(delay>5){schedule(tick,delay);return}
     const tile=document.querySelectorAll('.tile')[i];const rect=tile?.getBoundingClientRect();
     if(rect&&rect.bottom>0&&rect.top<innerHeight){cycleTile(i);lastStart=now}
     due[i]=now+cadence[i].hold;schedule(tick,100);
   };
   schedule(tick,cadence[0].first);
 }
 if(route==='home'){const tick=()=>{if(route!=='home'||paused||document.hidden)return;cycleHero();schedule(tick,5500)};schedule(tick,5500)}
}
let heroMotionToken=0;
function selectHeroSlide(index,manual=false){
 const host=document.querySelector('.hero-media');if(!host)return;
 const target=modulo(index,heroPhotos.length);
 if(target===heroIndex){if(manual)startTimers();return}
 const token=++heroMotionToken;heroIndex=target;
 const previous=[...host.querySelectorAll('img')],old=previous.pop();
 previous.forEach(el=>el.remove());if(old)old.style.opacity='1';
 const next=new Image();next.decoding='async';next.fetchPriority='high';next.src=displaySrc(heroPhotos[heroIndex],'hero');next.alt=photoAlt[heroPhotos[heroIndex]]||'Sports photography';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){host.replaceChildren(next)}
 else{
  next.style.opacity='0';host.append(next);
  next.decode().catch(()=>{}).then(()=>{
   if(token!==heroMotionToken||!host.isConnected)return;
   requestAnimationFrame(()=>requestAnimationFrame(()=>{if(token===heroMotionToken&&host.isConnected)next.style.opacity='1'}));
   setTimeout(()=>{if(token===heroMotionToken)old?.remove()},1100)
  });
 }
 warmHero();syncHeroProgress();host.setAttribute('aria-label','Explore '+data[heroCollectionIndex()].name+' photography');if(manual)startTimers();
}
function cycleHero(){selectHeroSlide(heroIndex+1)}
document.addEventListener('click',e=>{const button=e.target.closest('[data-hero-slide]');if(button&&route==='home')selectHeroSlide(Number(button.dataset.heroSlide),true)});
document.addEventListener('keydown',e=>{const button=e.target.closest('[data-hero-slide]');if(!button||route!=='home'||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=e.key==='Home'?0:e.key==='End'?heroPhotos.length-1:modulo(Number(button.dataset.heroSlide)+(e.key==='ArrowRight'?1:-1),heroPhotos.length);selectHeroSlide(i,true);document.querySelector('[data-hero-slide="'+i+'"]')?.focus()});
let heroSwipe=null,heroSwipeBlockUntil=0;
document.addEventListener('pointerdown',e=>{if(route!=='home'||e.pointerType!=='touch'||!e.isPrimary||!e.target.closest('.hero')||e.target.closest('button:not(.hero-media),a,input,textarea,select'))return;heroSwipe={id:e.pointerId,x:e.clientX,y:e.clientY}});
document.addEventListener('pointercancel',e=>{if(heroSwipe?.id===e.pointerId){heroSwipe=null;heroSwipeBlockUntil=Date.now()+400}});
document.addEventListener('pointerup',e=>{if(!heroSwipe||heroSwipe.id!==e.pointerId)return;const dx=e.clientX-heroSwipe.x,dy=e.clientY-heroSwipe.y;heroSwipe=null;if(Math.hypot(dx,dy)>14)heroSwipeBlockUntil=Date.now()+500;if(route==='home'&&Math.abs(dx)>=40&&Math.abs(dx)>Math.abs(dy)*1.35){selectHeroSlide(heroIndex+(dx<0?1:-1),true)}});
async function cycleTile(i){
 const tile=document.querySelectorAll('.tile')[i],host=tile?.querySelector('.media');if(!host||host.dataset.animating||paused)return;
 const d=data[i],c=cadence[i],old=host.querySelector('.current'),newIndex=highlightIndices[i][(highlightIndices[i].indexOf(tileIndex[i])+1)%highlightIndices[i].length];
 host.dataset.animating='1';const next=new Image();next.decoding='async';next.src=displaySrc(d.photos[newIndex],'tile');next.alt=photoAlt[d.photos[newIndex]]||d.name+' photography';next.className='next-frame';
 try{await next.decode()}catch{}if(!host.isConnected||paused||document.hidden){delete host.dataset.animating;return}
 tileIndex[i]=newIndex;host.append(next);transitionLog.push({category:d.name,time:performance.now(),interval:c.hold,duration:c.duration});if(transitionLog.length>100)transitionLog.shift();
 const oldTransform=getComputedStyle(old).transform;
 const easing='cubic-bezier(0.22,1,0.36,1)', duration=c.duration;
 const option={duration,easing,fill:'forwards'};
 // Keep mobile framing fixed during the slideshow. A clean crossfade eliminates zoom-cropping and blur trails.
 if(matchMedia('(max-width:700px)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches){
  const time=matchMedia('(prefers-reduced-motion:reduce)').matches?0:Math.round(duration*.78);
  next.animate([{opacity:0},{opacity:1}],{duration:time,easing:'ease-out',fill:'forwards'});
  setTimeout(()=>{if(!host.isConnected)return;old.remove();next.getAnimations().forEach(a=>a.cancel());next.className='current';delete host.dataset.animating;const dot=tile.querySelector('.dots');if(dot)dot.outerHTML=bentoDots(i,newIndex)},time+20);return;
 }
 next.animate([{transform:'translateX(0) scale(1.015)',opacity:0},{offset:.38,opacity:.72},{transform:'translateX(0) scale(1.015)',opacity:1}],option);
 old.animate([{transform:oldTransform,opacity:1},{offset:.27,opacity:.91},{transform:'translateX(-'+(c.drift+6)+'%) scale(1.08)',opacity:0}],option);
 const echoes=[.16].map((o,j)=>{
   const echo=old.cloneNode();echo.className='echo';echo.alt='';echo.setAttribute('aria-hidden','true');host.append(echo);
   echo.animate([{transform:oldTransform,opacity:0},{offset:.18,opacity:o},{transform:'translateX(-'+(c.drift+3+j*3)+'%) scale(1.075)',opacity:0}],{duration:duration*.63+j*85,delay:60+j*55,easing,fill:'both'});return echo
 });
 setTimeout(()=>{if(!host.isConnected)return;old.remove();echoes.forEach(x=>x.remove());next.getAnimations().forEach(a=>a.cancel());next.className='current';delete host.dataset.animating;const dot=tile.querySelector('.dots');if(dot)dot.outerHTML=bentoDots(i,newIndex)},duration+35)
}

let expandCueGeneration=0;
function hideExpandCue(){expandCueGeneration++;document.querySelector('.flow')?.classList.remove('cue-ready')}
function revealExpandCue(delay=0){
 const host=document.querySelector('.flow');if(!host)return;
 const gen=++expandCueGeneration;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const reveal=()=>{if(gen===expandCueGeneration&&host.isConnected&&route==='cover'&&!flowMoving)host.classList.add('cue-ready')};
 if(reduced){reveal();return}
 setTimeout(()=>requestAnimationFrame(()=>requestAnimationFrame(reveal)),delay)
}
function selectGalleryPhoto(index){
 const host=document.querySelector('.flow');if(!host)return;
 const n=data[category].photos.length;
 // Invalidate any queued next/previous animation and install the requested photo immediately.
 hideExpandCue();flowToken++;flowMoving=false;flowQueue=null;flowIndex=modulo(index,n);flowVirtual=flowIndex;
 const anchor=host.querySelector('.edge'),fragment=document.createDocumentFragment(),bounds=flowBounds();
 for(let slot=-2;slot<=2;slot++)fragment.append(virtualPhoto(flowVirtual+slot,slot,bounds));
 host.querySelectorAll('[data-vslot]').forEach(el=>el.remove());
 host.insertBefore(fragment,anchor);hydrateFlow(host);
 syncFlowProgress();
 document.querySelectorAll('.thumbnails [data-index]').forEach(button=>{
   const active=Number(button.dataset.index)===flowIndex;
   button.setAttribute('aria-pressed',String(active));button.querySelector('img').classList.toggle('active',active);
 });
 // Return directly to the Cover Flow theater. Never animate the page through intervening content.
 window.scrollTo({top:0,left:0,behavior:'instant'});
 const center=host.querySelector('.center');
 center?.focus({preventScroll:true});
 if(center&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   center.animate([{opacity:.25,scale:.96},{opacity:1,scale:1}],{duration:250,easing:'cubic-bezier(.22,1,.36,1)'});
 revealExpandCue(270);
}
function updateFlow(delta,index){
 const host=document.querySelector('.flow');if(!host)return;
 const n=data[category].photos.length;let move=delta;
 if(index!==undefined){move=modulo(index-flowIndex,n);if(move>n/2)move-=n}
 if(move===0)return;
 if(flowMoving){flowQueue={delta:move,index:index};return}
 if(Math.abs(move)>1){
   const target=modulo(flowIndex+move,n);flowQueue={delta:0,index:target};move=Math.sign(move);
 }
 const start=flowVirtual,dest=start+move,bounds=flowBounds();
 const previous=[...host.querySelectorAll('[data-vslot]')];
 const present=new Map(previous.map(el=>[Number(el.dataset.vslot),el]));
 // Introduce the next outer photo off-stage. Existing photographs keep their DOM identity and reflection.
 for(let v=dest-2;v<=dest+2;v++)if(!present.has(v)){
   const el=virtualPhoto(v,v-start,bounds);host.insertBefore(el,host.querySelector('.edge'));present.set(v,el);
 }
 hideExpandCue();host.getBoundingClientRect();
 flowMoving=true;const token=++flowToken;
 flowVirtual=dest;flowIndex=modulo(dest,n);
 present.forEach((el,v)=>setFlowSlot(el,v-dest,bounds));hydrateFlow(host);alignFlowArrows();
 syncFlowProgress();document.querySelectorAll('.thumbnails [data-index]').forEach(button=>{const active=Number(button.dataset.index)===flowIndex;button.setAttribute('aria-pressed',String(active));button.querySelector('img').classList.toggle('active',active)});
 const time=matchMedia('(prefers-reduced-motion: reduce)').matches?0:700;
 setTimeout(()=>{if(token!==flowToken||!host.isConnected)return;present.forEach((el,v)=>{if(Math.abs(v-dest)>2)el.remove()});flowMoving=false;alignFlowArrows();let queued=flowQueue;flowQueue=null;if(queued){updateFlow(queued.delta,queued.index);if(!flowMoving)revealExpandCue(0)}else revealExpandCue(20)},time);
}
function render(){stopTimers();document.title=({home:'Los Angeles Photographer | Sports, Portraits & Events | SwerbzShotz',gallery:'Photography Gallery | SwerbzShotz',about:'About SwerbzShotz | Los Angeles Photographer',faq:'Photography FAQ | SwerbzShotz',cover:data[category].name+' Photography | SwerbzShotz'})[route]||'SwerbzShotz';document.body.classList.toggle('paused',paused);app.innerHTML=({home,gallery,cover,faq,about}[route]||home)();window.scrollTo(0,0);if(route==='gallery')document.querySelectorAll('.tile .media').forEach((el,i)=>el.style.setProperty('--hold',cadence[i].hold+'ms'));startTimers();refreshControls();if(route==='cover'){layoutCoverStage();requestAnimationFrame(layoutCoverStage);document.fonts.ready.then(()=>{if(route==='cover'&&!flowMoving)layoutCoverStage()});selectorVisual();revealExpandCue(80)}}
let changingPage=false;
function go(r,c,heroTapped=false){
 if(changingPage)return;
 rememberUiHistory();if(document.querySelector('.menu-panel.open')){replaceNextRoute=true;closeMobileMenu()}
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const before=route;categorySelectorFrom=(before==='cover'&&r==='cover'&&c!==undefined)?(selectorDraggedIndex??category):null;selectorDraggedIndex=null;
 const heroToGallery=before==='home'&&r==='gallery';
 const heroCategory=heroToGallery?heroCollectionIndex():0,heroKey=heroToGallery?heroPhotos[heroIndex]:null;
 const tileToCover=before==='gallery'&&r==='cover';
 const from=heroToGallery?document.querySelector('.hero-media img:last-child'):tileToCover?document.querySelectorAll('.tile')[c]?.querySelector('.current'):null;
 const crop=from?.closest('.tile')||from;
 const bounds=crop?.getBoundingClientRect();
 let ghost;
 if(from&&bounds&&!reduce){
   ghost=document.createElement('div');ghost.className='route-ghost'+(heroToGallery?' hero-route-ghost':'');if(heroToGallery)ghost.dataset.destination=String(heroCategory);
   Object.assign(ghost.style,{left:bounds.left+'px',top:bounds.top+'px',width:bounds.width+'px',height:bounds.height+'px',borderRadius:heroToGallery?'0px':getComputedStyle(crop).borderRadius});
   const img=from.cloneNode();img.removeAttribute('class');img.removeAttribute('style');if(heroToGallery)img.style.objectPosition=getComputedStyle(from).objectPosition;ghost.append(img);
   document.body.append(ghost);
 }
 if(heroToGallery){const idx=data[heroCategory].photos.indexOf(heroKey);tileIndex[heroCategory]=heroTapped&&highlightIndices[heroCategory].includes(idx)?idx:highlightIndices[heroCategory][0]}
 const panel=document.querySelector('.panel'); if(panel){panel.remove();document.querySelector('.overlay')?.remove();inquiryAnchor?.classList.remove('glass-inquiry-launch');inquiryOpen=false;inquiryClosing=false;inquiryAnchor=null;releaseInquirySheet();}
 closePhotoLightbox();
 route=r;if(c!==undefined){category=c;flowIndex=tileToCover?tileIndex[c]%data[c].photos.length:highlightIndices[c][0]}
 render();
 const heroDest=heroToGallery?document.querySelector('.tile[data-cat="'+heroCategory+'"]'):null;
 if(heroDest){const box=heroDest.getBoundingClientRect();if(box.bottom>innerHeight-12||box.top<0)heroDest.scrollIntoView({block:'center',behavior:'instant'})}
 pushUiHistory();if(reduce)return;if(r==='cover'){hideExpandCue();revealExpandCue(tileToCover?950:before==='cover'?310:680)}
 if(before==='cover'&&r==='cover'){document.querySelectorAll('.cover-title,.flow,.collection-contact').forEach(el=>el.animate([{opacity:.35,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:280,easing:'cubic-bezier(.22,1,.36,1)'}));return;}
 changingPage=true;
 const dest=heroToGallery?heroDest:tileToCover?document.querySelector('.flow .center img.main'):null;
 const entrance=document.querySelector('main');
 if(ghost&&dest&&heroToGallery){
   const d=dest.getBoundingClientRect(),duration=760;
   const targetImage=dest.querySelector('.media img'),ghostImage=ghost.querySelector('img');
   if(!d.width||!d.height){ghost.remove();changingPage=false;}
   else{
     // The source frame shrinks into its category. If not among the configured four,
     // the ghost fades into that card's normal first slide instead of altering the sequence.
     const fromPosition=ghostImage.style.objectPosition;
     const toPosition=targetImage&&targetImage.src.split("/").pop()===ghostImage.src.split("/").pop()?getComputedStyle(targetImage).objectPosition:(heroKey==='p05'?'50% 24%':'50% 42%');
     ghostImage.animate([{objectPosition:fromPosition},{objectPosition:toPosition}],{duration,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
     const a=ghost.animate([{left:bounds.left+'px',top:bounds.top+'px',width:bounds.width+'px',height:bounds.height+'px',borderRadius:'0px',opacity:1},{offset:.80,opacity:1},{left:d.left+'px',top:d.top+'px',width:d.width+'px',height:d.height+'px',borderRadius:getComputedStyle(dest).borderRadius,opacity:0}],{duration,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
     const finish=()=>{ghost.remove();changingPage=false};a.finished.then(finish,finish);
   }
 }else if(ghost&&dest){
   const d=dest.getBoundingClientRect(), sx=d.width/bounds.width,sy=d.height/bounds.height;
   if(d.width&&d.height){
     dest.style.visibility='hidden';
     const animation=ghost.animate([{left:bounds.left+'px',top:bounds.top+'px',width:bounds.width+'px',height:bounds.height+'px',borderRadius:heroToGallery?'0px':getComputedStyle(crop).borderRadius,clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)'},{offset:.53,clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)'},{left:d.left+'px',top:d.top+'px',width:d.width+'px',height:d.height+'px',borderRadius:heroToGallery?'15px':'13px',clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)'}],{duration:920,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
     animation.finished.then(()=>{dest.style.visibility='';ghost.remove();changingPage=false},()=>{dest.style.visibility='';ghost.remove();changingPage=false});
   }else{ghost.remove();changingPage=false;}
 }else{
   ghost?.remove();
   const a=entrance?.animate([{clipPath:'polygon(0 0,100% 0,100% 0,0 14%)',opacity:.35},{clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)',opacity:1}],{duration:650,easing:'cubic-bezier(.22,1,.36,1)'});
   if(a)a.finished.then(()=>changingPage=false,()=>changingPage=false);else changingPage=false;
 }
 const nodes=heroToGallery?[...document.querySelectorAll('.page-heading,.tile')].filter(el=>el!==heroDest):tileToCover?[...document.querySelectorAll('.back,.cover-title,.categories,.flow .left,.flow .right,.flow-meta,.thumbnails,.sports-cta')]:[...document.querySelectorAll('.about-copy,.about-photo,.page-heading,.headline,.sub')];
 nodes.forEach((el,i)=>el.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:620,delay:heroToGallery?180+i*75:120+i*55,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
}
function choose(kind,val){if(kind==='la'){la=val;go('home')}}
function refreshControls(){document.querySelectorAll('[data-choice]').forEach(el=>{const [kind,val]=el.dataset.choice.split(':');el.setAttribute('aria-pressed',String(kind==='la'&&la===val))})}
document.addEventListener('click',e=>{const el=e.target.closest('[data-route],[data-cat],[data-index],[data-action],[data-choice]');if(!el)return;if(el.hasAttribute('data-choice')){choose(...el.dataset.choice.split(':'));return}if(el.hasAttribute('data-route')){e.preventDefault();go(el.dataset.route);return}if(el.hasAttribute('data-cat')){e.preventDefault();go('cover',Number(el.dataset.cat));return}if(el.hasAttribute('data-index')){selectGalleryPhoto(Number(el.dataset.index));return}switch(el.dataset.action){case 'camera-shutter':playCameraShutter(el);break;case 'hero-photo':if(e.detail===0||Date.now()>=heroSwipeBlockUntil)go('gallery',undefined,true);break;case 'gallery':go('gallery');break;case 'book':inquiry(el,'general');break;case 'sports-book':if(route==='cover'&&category===0)inquiry(el,'sports');break;case 'category-book':if(route==='cover'&&category!==0)inquiry(el,'category');break;case 'close':requestUiClose();break;case 'viewer-prev':changeViewerPhoto(-1);break;case 'viewer-next':changeViewerPhoto(1);break;case 'menu-close':requestUiClose();break;case 'menu':{if(document.querySelector('.menu-panel.open'))requestUiClose();else openMobileMenu();break}case 'prev':updateFlow(-1);break;case 'next':updateFlow(1);break;case 'expand':if(Date.now()<swipedUntil)break;openPhotoLightbox(el);break;case 'pause':paused=!paused;document.body.classList.toggle('paused',paused);document.querySelectorAll('.pause').forEach(b=>{b.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');b.classList.toggle('playing',paused);b.innerHTML=pauseIcon()});document.querySelectorAll('.motion-label').forEach(e=>e.textContent=paused?'Play':'Pause');startTimers();break;case 'faq':{toggleFaq(el);break}case 'controls':break;case 'test-motion':if(route!=='gallery')go('gallery');if(!paused)cycleTile(0);break}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){requestUiClose();controlsOpen=false}if(route==='cover'&&!document.querySelector('.panel')&&!document.querySelector('.lightbox')){if(e.key==='ArrowLeft')updateFlow(-1);if(e.key==='ArrowRight')updateFlow(1)}if((e.key==='Enter'||e.key===' ')&&e.target.matches('.photo')){e.preventDefault();e.target.click()}});
let flowDrag=null,swipedUntil=0;
document.addEventListener('pointerdown',e=>{if(e.target.closest('.flow')&&!e.target.closest('button')&&e.isPrimary)flowDrag={id:e.pointerId,x:e.clientX,y:e.clientY}});
document.addEventListener('pointercancel',e=>{if(flowDrag?.id===e.pointerId)flowDrag=null});
document.addEventListener('pointerup',e=>{if(flowDrag?.id!==e.pointerId)return;const dx=e.clientX-flowDrag.x,dy=e.clientY-flowDrag.y;flowDrag=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){swipedUntil=Date.now()+350;updateFlow(dx<0?1:-1)}});
document.addEventListener('visibilitychange',startTimers);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches){paused=true;startTimers()}});
document.addEventListener('scroll',()=>{if(route==='about'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelector('.about-photo')?.style.setProperty('--photo-depth',Math.min(25,scrollY*.13)+'px')}},{passive:true});

// Selector is click/tap/drag accessible. Update only on release; do not hijack vertical scrolling.
let selectorDrag=null,selectorSuppressUntil=0,selectorDraggedIndex=null,categorySelectorFrom=null;
function setSelectorIndex(track,index){track.style.setProperty("--selector-index",index);const thumb=track.querySelector(".selector-thumb");if(thumb)thumb.style.transform="translateX("+(index*100)+"%)"}
function selectorVisual(){
 const track=document.querySelector('.collection-selector');if(!track)return;
 const thumb=track.querySelector('.selector-thumb');const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const previous=categorySelectorFrom,target=category;categorySelectorFrom=null;
 thumb.style.transition='none';setSelectorIndex(track,target);
 if(previous!==null&&previous!==target&&!reduce){
   const slide=thumb.animate([{transform:'translateX('+(previous*100)+'%)'},{transform:'translateX('+(target*100)+'%)'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
   slide.finished.then(()=>{if(thumb.isConnected)thumb.style.removeProperty('transition')}).catch(()=>{});
 }else thumb.style.removeProperty('transition');
}
function selectorIndex(e,track){const r=track.getBoundingClientRect();return Math.max(0,Math.min(4,Math.floor((e.clientX-r.left)/r.width*5)))}
document.addEventListener('pointerdown',e=>{const track=e.target.closest('.collection-selector');if(!track||e.button>0)return;selectorDrag={track,x:e.clientX,y:e.clientY,moved:false,index:category,id:e.pointerId}},{passive:true});
document.addEventListener('pointermove',e=>{
 const g=selectorDrag;if(!g||e.pointerId!==g.id||!g.track.isConnected)return;
 const dx=Math.abs(e.clientX-g.x),dy=Math.abs(e.clientY-g.y);
 if(!g.moved&&dy>10&&dy>dx){selectorDrag=null;return}
 if(dx>9&&!g.moved){g.moved=true;g.track.classList.add('dragging');try{g.track.setPointerCapture(e.pointerId)}catch{}}
 if(!g.moved)return;
 g.index=selectorIndex(e,g.track);setSelectorIndex(g.track,g.index);g.track.querySelectorAll('.chip').forEach((b,i)=>b.classList.toggle('preview-selected',i===g.index));
},{passive:true});
function resetSelectorDrag(){const g=selectorDrag;selectorDrag=null;if(!g)return;g.track.classList.remove('dragging');g.track.querySelectorAll('.preview-selected').forEach(x=>x.classList.remove('preview-selected'));setSelectorIndex(g.track,category)}
document.addEventListener('pointerup',e=>{const g=selectorDrag;if(!g||e.pointerId!==g.id)return;const target=g.index,moved=g.moved;resetSelectorDrag();if(moved){selectorSuppressUntil=Date.now()+450;if(target!==category){selectorDraggedIndex=target;go('cover',target)}}},{passive:true});
document.addEventListener('pointercancel',resetSelectorDrag,{passive:true});
document.addEventListener('click',e=>{if(Date.now()<selectorSuppressUntil&&e.target.closest('.collection-selector')){e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener('keydown',e=>{
 const button=e.target.closest('.collection-selector .chip');if(!button)return;
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 e.preventDefault();e.stopImmediatePropagation();let index=Number(button.dataset.cat);
 index=e.key==='Home'?0:e.key==='End'?4:Math.min(4,Math.max(0,index+(e.key==='ArrowRight'?1:-1)));
 if(index!==category){go('cover',index);requestAnimationFrame(()=>document.querySelector('.collection-selector [data-cat="'+index+'"]')?.focus({preventScroll:true}))}
},true);

render();uiHistoryReady=true;rememberUiHistory();if(initialBooking){history.replaceState(uiSnapshot(),'#home',routeUrl(uiSnapshot()));inquiry(document.querySelector('.hero-actions [data-action=book]'))}else if(q.get('page')==='inquiry'){go('cover',0);inquiry(document.querySelector('[data-action=sports-book]'),'sports')}
if(!publicSite)window.preview={go,choose,cycleTile,cycleHero,updateFlow,stopTimers,cadence,transitionLog};

// Mouse-positioned glass highlight, event-driven (no render loop or touch listeners).
const hoverQuery=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
let hoverTick=0,hoverPoint=null;
document.addEventListener('pointermove',e=>{
 if(!hoverQuery.matches||e.pointerType!=='mouse')return;
 const tile=e.target.closest('.tile');if(!tile)return;
 hoverPoint={tile,x:e.clientX,y:e.clientY};
 if(hoverTick)return;
 hoverTick=requestAnimationFrame(()=>{hoverTick=0;const p=hoverPoint;if(!p?.tile.isConnected)return;const r=p.tile.getBoundingClientRect();p.tile.style.setProperty('--hover-x',((p.x-r.left)/r.width*100).toFixed(1)+'%');p.tile.style.setProperty('--hover-y',((p.y-r.top)/r.height*100).toFixed(1)+'%');});
},{passive:true});

// Touch-down highlight, release on pointerup/cancel/scroll. Does not intercept taps.
let touchTarget=null,touchStart=null,touchTimer=0;
function clearTouch(){if(touchTarget)touchTarget.classList.remove('touch-focus');touchTarget=null;touchStart=null;clearTimeout(touchTimer)}
document.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='touch')return;clearTouch();
 const t=e.target.closest('.tile,button,.flow .photo[role=button],.back,.menu-panel a,.contact-small,.alt');
 if(!t)return;touchTarget=t.closest('.faq')||t;touchStart={x:e.clientX,y:e.clientY};touchTarget.classList.add('touch-focus');
},{passive:true});
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&touchStart&&Math.hypot(e.clientX-touchStart.x,e.clientY-touchStart.y)>12)clearTouch()},{passive:true});
document.addEventListener('pointerup',e=>{if(e.pointerType==='touch'&&touchTarget){touchTimer=setTimeout(clearTouch,150)}},{passive:true});
document.addEventListener('pointercancel',clearTouch,{passive:true});window.addEventListener('blur',clearTouch);

