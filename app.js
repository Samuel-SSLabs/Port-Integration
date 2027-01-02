'use strict';

const WORKER_PADRAO_URL = 'https://sslabs-port-proxy.ssbs.workers.dev';
let CLOUDFLARE_WORKER_PROXY = (typeof window !== 'undefined' && localStorage.getItem('sslabs_worker_override')) || WORKER_PADRAO_URL;
if (typeof window !== 'undefined') {
  try {
    const o = localStorage.getItem('sslabs_worker_override');
    if (o && (o.includes('sslabs-port-proxy-alt') || o.includes('l55941616'))) {
      localStorage.removeItem('sslabs_worker_override');
      CLOUDFLARE_WORKER_PROXY = WORKER_PADRAO_URL;
    }
  } catch (e) {}
}
const MODO_ESTATICO_ECONOMICO = true;
const GITHUB_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

if (typeof window !== 'undefined') {
  window.definirWorkerProxy = function(novaUrl) {
    if (novaUrl && typeof novaUrl === 'string') {
      const urlLimpa = novaUrl.trim().replace(/\/$/, '');
      localStorage.setItem('sslabs_worker_override', urlLimpa);
      CLOUDFLARE_WORKER_PROXY = urlLimpa;
    } else {
      localStorage.removeItem('sslabs_worker_override');
      CLOUDFLARE_WORKER_PROXY = WORKER_PADRAO_URL;
    }
    return CLOUDFLARE_WORKER_PROXY;
  };
}


try {
  // Purga de caches legados para recarregar capas oficiais atualizadas (eliminando fallbacks antigos)
  Object.keys(localStorage).forEach(k => {
    if (k.startsWith('port_cover_') && !k.startsWith('port_cover_v4_')) {
      localStorage.removeItem(k);
    }
  });
} catch (e) {}

// ── SERVIDORES OFICIAIS DO DISCORD DOS PROJETOS (APENAS CONVITES 100% VÁLIDOS E ATIVOS) ──
const DISCORD_MAP = {
  "shadps4-emu/shadps4": "https://discord.gg/bFJxfftGW6",
  "supermedo/bloodborne_pc": "https://discord.gg/bFJxfftGW6",
  "ajncsystem/shadowofthecolossus-pc": "https://discord.gg/bFJxfftGW6",
  "hayatog/tlg_pc": "https://discord.gg/bFJxfftGW6",
  "felipeprado0/gow3_pc": "https://discord.gg/bFJxfftGW6",
  "blacklineinteractive/driveclub-port": "https://discord.gg/bFJxfftGW6",
  "junminlee2004/gr2fork": "https://discord.gg/bFJxfftGW6",
  "bloodborne-native/bloodborne-recomp": "https://discord.gg/bFJxfftGW6",
  "loreanxavier/pt-pc": "https://discord.gg/bFJxfftGW6",

  "red-prig/fpps4": "https://discord.gg/up9qatpX7M",

  "harbourmasters/shipwright": "https://discord.com/invite/harbourmasters",
  "harbourmasters/starship": "https://discord.com/invite/harbourmasters",
  "harbourmasters/spaghettikart": "https://discord.com/invite/harbourmasters",
  "2ship2harkinian/2ship2harkinian": "https://discord.com/invite/harbourmasters",

  "zelda64recomp/zelda64recomp": "https://discord.gg/AWZThJ4dPf",
  "banjorecomp/banjorecomp": "https://discord.gg/AWZThJ4dPf",
  "denkishi/ssbu-recomp": "https://discord.gg/AWZThJ4dPf",
  "peiikai/lasrecomp": "https://discord.gg/AWZThJ4dPf",

  "open-goal/jak-project": "https://discord.gg/VZbXMHXzWv",

  "coop-deluxe/sm64coopdx": "https://discord.gg/TJVKHS4",
  "sm64pc/sm64ex": "https://discord.gg/TJVKHS4",

  "diasurgical/devilutionx": "https://discord.gg/devilutionx-518540764754608128",

  "openrct2/openrct2": "https://discord.gg/ZXZd8D8",

  "vcmi/vcmi": "https://discord.gg/chBT42V",

  "snesrev/zelda3": "https://discord.gg/AJJbJAzNNJ",

  "twilitrealm/dusklight": "https://discord.gg/6NpMhefCK9",

  "phoboslab/wipeout-rewrite": "https://discord.gg/wipeout",

  "dinosaurplanetrecomp/dino-recomp": "https://discord.gg/dinosaurplanet",

  "noelfb/celeste": "https://discord.gg/celeste",

  "cutarev/sh2-nx": "https://discord.gg/silenthill"
};

const LOCAL_COVERS_MANIFEST = [
  "007eon-recomp-pc",
  "007frwl-xberecomp-pc",
  "13-sentinels-aegis-rim-pc-pc",
  "2-ship-2-harkinian",
  "3on3nhl-recomp-pc",
  "999sian-melee-pc",
  "ac4-port-pc",
  "acfa-port-pc",
  "acgc-pc-port-pc",
  "aikatore-recvx-enhanced-recomp",
  "alexbeavs-ps1-ports-parasite-eve-recomp",
  "alexbeavs-ps1-ports-syphon-filter-2-recomp",
  "alien-trilogy-remastered-pc",
  "ape-escape-recomp",
  "ascension-r-pc",
  "astralchain-pc-pc",
  "astros-playroom-ps5-pc",
  "asuras-wrath-recomp-pc",
  "athelas-pc",
  "banjo-recomp-n64",
  "banjo-tooie-scurvy-dog-port-pc",
  "basara4-native-pc-pc",
  "battle-for-naboo-pc",
  "battletanx-global-assault-pc-port-pc",
  "beatrixzy-pgr4-recomp",
  "beetlerecomp-pc",
  "birabittoh-eternalsonatareprise",
  "birabittoh-kameorepowered",
  "birabittoh-nocturnerecomp",
  "black-fps-pc",
  "bloodborne-recomp-native",
  "bloodborne-supermedo-pc",
  "bloodborne_mac_port-pc",
  "blue-dragon-recomp",
  "body-harvest-recomp-pc",
  "brawlrecompiled-pc",
  "burnout-3-takedawn",
  "burnout-revenge-recomp",
  "burnout3-pc-pc",
  "carlosrmz009-littleplanet",
  "castlevania-sotn-recomp",
  "catmidori-gogoackman1recomp-pc",
  "cdlewis-snowboardkids2-recomp",
  "celeste-native-decomp",
  "cellenseres-sssv-recomp",
  "chrissotraidis-bluewake",
  "chrissotraidis-sunpad",
  "clickingmaster-ssrecomp",
  "codepdbh-psprecomp-vcs-android",
  "cogbox-pc",
  "condemned2recomp-pc",
  "conker-recompiled",
  "cosmic-recompi-pc",
  "cps2-recomp-arcade",
  "crackdown-recomp",
  "crash-bandicoot-2-recomp",
  "crashbandicoot-launcher-pc",
  "crashott-pc-pc",
  "ctr-nitrofueled-pc",
  "ctr-pc-port-pc",
  "cubic-heroes-pc",
  "cvlod_recomp-pc",
  "danielgomesvieira2000-wave-race-64-recomp",
  "danisandoval-fukami",
  "dantes-inferno-recomp",
  "daviddaco1-nconr3-wii-pc",
  "dc_recomp-pc",
  "dead-or-alive-xtreme-2-recompilation-pc",
  "defjamffny-pc",
  "demons-souls-ps5-pc",
  "devilutionx-diablo",
  "diddy-kong-racing-recomp",
  "dinosaurplanetrecomp-dino-recomp",
  "doa2u-re-pc",
  "doa3-re-pc",
  "donkey-kong-64-recomp",
  "dorpxp-driftdroid",
  "dot-hack-versus-port-pc",
  "dougchansan-mk8-recomp-pc",
  "downhill-revived-pc",
  "dragons-crown-pro-pc-pc",
  "drakengard-3-recomp-pc",
  "driv3r-decompilation-pc",
  "driveclub-pc-port",
  "driveclub-port-pc",
  "eandis-sdoj-recomp",
  "edgeoftimerecomp-pc",
  "elliotttate-dkc1recomp",
  "estacado-the-darkness-recomp-pc",
  "eternaldarknessrecomp-pc",
  "expansionpak-moderngekko",
  "fabioap-cpu-tekken3recomp",
  "fable-2-recomp",
  "faligame-lost-odyssey-hd-remaster",
  "fci-recomp-pc",
  "fear360-recomp-pc",
  "felipeprado0-gow3-pc",
  "fifa-street-pc-port-pc",
  "fighting-force-pc",
  "finesthourremastered-pc",
  "flow-ps3-port-pc",
  "fm3-regpu-pc",
  "forza-horizon-recomp",
  "frankhun88453-cod3recomp",
  "gauntlet-dark-legacy-pc-port-pc",
  "gears-judgment-recomp",
  "genrythefox0-project-2099",
  "ghostrecon2-recomp-pc",
  "gnsb-ufc-3-ps4-port-pc",
  "god-of-war-3-remastered-pc-port-ps4-arabic-translation-pc",
  "god-of-war-ascension-pc",
  "god-of-war-ps2-recomp",
  "god-of-war-sons-of-sparta-pc-pc",
  "goldeneye-007-metal",
  "goldeneye-007-xbla-pc-recomp-pc",
  "gow-ascension-pc-pc",
  "gow-native-pc-pc",
  "gow-psp-recomp-pc",
  "gr2_pc-pc",
  "gr2port-pc",
  "gt5-recomp-pc",
  "gta-lcs-recomp",
  "gta-stories-recompiled-pc",
  "gtav-recomp-pc",
  "gtteancum-sote-recomp",
  "gumpolas-tootawersrecomp",
  "harvestmoon64recomp-harvestmoon64recomp",
  "haze-recomp-pc",
  "hollywoodakeem-svr07-recomp",
  "hybrid-heaven-recomp-pc",
  "ico-ps2-pc",
  "iexplosiverage-dbz-burst-limit-recompiled",
  "infamous-first-light-pc-pc",
  "infamous-second-son-pc",
  "infamous-second-son-pc-port-pc",
  "infamous2-port-pc",
  "infamous2-recomp-pc",
  "issn_pc-pc",
  "jackandbeans-snap64recomp",
  "jackpoison-prog-ringout",
  "jcsix694-def-jam-vendetta-recomp",
  "jet-set-radio-future-recomp",
  "jetmoto2-recomp-pc",
  "jorge262007-fftarecomp",
  "jorjbarbosa-naruto-rise-recomp",
  "kaikoclanworth1-wwe-svr2011-pc",
  "karpur-pc",
  "kawaiibunga-mkvdcu-recomp",
  "keepvaibin-nebula",
  "kigold-recomp-pc",
  "killzonerecomp-pc",
  "klorfmorf-goemon64recomp",
  "knack-ii-pc-port-pc",
  "laytonmotdmpcport-pc",
  "lesca-killzone-shadowfall-pc",
  "letsgo-recomp-pc",
  "lfarroco-ogre-battle-64-recomp",
  "liberty-pro-max-pc",
  "lichii-pc",
  "lichii-sharkiix-version-pc",
  "linkssy2-darkwatchdarkeredition-pc",
  "linkssy2-roadrash64recompiled",
  "littlebigplanet-3---pc",
  "littlebitua-dprecomp",
  "live-and-recompiled-pc",
  "lost-odyssey-recomp",
  "luigis-mansion-recompiled-pc",
  "m1ndcrap-sega-superstars-tennis-rematch",
  "madelrandel-blip-nfsmw-recompiled",
  "marathonrecomp-pc",
  "mario-kart-64-spaghettikart",
  "mariotennisrecomp-pc",
  "marvel-nemesis-recomp-pc",
  "masterspike52-redahm",
  "masterspike52-renut",
  "matterfall-pc-port-pc",
  "medal-of-honor-psx-recomp-pc",
  "medievil_2019_pc_port-pc",
  "megaman64recomp-megaman64recompiled",
  "metroid-dread-recomp-pc",
  "mgs-snakes-pc",
  "mh4-ultimate-dc-pc",
  "mhgurecomp-pc",
  "midnight-club-la-recomp",
  "moh-europeanassault-pc-port-pc",
  "motorstormaeps2recomp-pc",
  "mstan-megamanx4recomp",
  "mstan-megamanxsnesrecomp",
  "mstan-metroidprimehuntersrecomp",
  "mstan-supermarioworldrecomp",
  "mstan-supermetroidrecomp",
  "mstan-tomba2recomp",
  "mstan-tombarecomp",
  "mstan-yoshisislandrecomp-pc",
  "naruto-the-broken-bond-pc-port-pc",
  "nativ-pc",
  "nebadasswifty-masseffect-nx",
  "nevercookfirst-dimensionsrecomp",
  "newsuperpaperbros-pc",
  "ng2recomp-pc",
  "nikolaygorb-perfectdarkzerorecomp",
  "ninja-gaiden-black-recomp",
  "norain211-doaxvb-re",
  "novapowers0-bloodyroar2recomp",
  "novapowers0-dbz-budokai-3-hd-collection",
  "odin-sphere-leifthrasir-pc-pc",
  "opencmr2-pc",
  "opencommunityedition-opence",
  "opengoal-jak-project",
  "opengp-pc",
  "openlara-tomb-raider",
  "openmohaa-pc",
  "openrac-pc",
  "opentricky-pc",
  "opokxeno-xenogears-recomp",
  "otherm-recomp-pc",
  "p3fes-decompilation-pc",
  "pandora-tower-pc-pc",
  "parkerallan-doa3-recomp",
  "paulcombal-mw2-recompiled",
  "pe2-pc-port-pc",
  "peiikai-lasrecomp",
  "perfect-dark-pc",
  "perfect-dark-xbla-pc-recomp-pc",
  "pgr4-regpu-pc",
  "pilotwings-64-recomp-pc",
  "piratesatworldsendrecomp-pc",
  "pokemon-xd-pc-port-pc",
  "pommy-recomp-pc",
  "portingpete-black-2006-recomp",
  "prj-gd-engine-pc",
  "project-helghast-pc",
  "project-midas-pc",
  "project-vekta-pc",
  "prototype-pc-slop-pc",
  "ps3nhllegacyrecomp-pc",
  "pt-pc-native",
  "racing-8-dx-recomp-pc",
  "rage-wars-recompiled-pc",
  "rampage-pc",
  "recompia-pc",
  "red-tv141-dc2-ps2recomp",
  "regaliant-pc",
  "regh2-pc",
  "resident-evil-3-recomp",
  "resistance-fall-of-man-recomp-pc",
  "revivedx-savagewindrecomp-botw-pc",
  "revosucks-bm64recomp",
  "rock-and-roll-racing-pc",
  "rogue-galaxy-recomp-pc",
  "roll-away-psx-pc-recomp-pc",
  "rush2049-recomp-pc",
  "sacredstonesrecomp-pc",
  "sampreeth004-nfs-carbon-recomp",
  "sanctuaryport-pc",
  "saulob-geometry-wars-retro-evolved-2-recompiled",
  "saulob-hard-corps-uprising-recompiled",
  "sciaschi-cbfd-recompiled",
  "scooby-doo-refrightened-pc",
  "sf-pc-port-pc",
  "shadow-of-the-colossus-pc",
  "shadowofthecolossus-pc-framegen-pc",
  "shadowofthecolossuspc-pc",
  "shadps4-pc",
  "shaolinmonksrecomp-pc",
  "shiningforceneo-recomp-pc",
  "shinobi-ps2-recomp-pc",
  "ship-of-harkinian",
  "silent-hill-2-recomp-ps2",
  "silent-hill-decomp-pc",
  "silent-hill-downpour-recomp",
  "silly-reencounter-pc",
  "sinan-karakaya-dq8-recompiled",
  "sirhalo23-ridgeracer6-recompilation",
  "skate-3-recomp",
  "skullburglar-pc",
  "sm64-coop-dx",
  "sms-pc-port-pc",
  "solarcookies-tip-recomp",
  "sonic-1-2-decompilation",
  "sonic-cd-decompilation",
  "sonic-mania-decomp",
  "sonic-riders-recomp-pc",
  "sonic-unleashed-recomp",
  "sonic06-recomp-pc",
  "sonicdcer-dnzhrecomp",
  "soulcaliburiii_recomp-pc",
  "spaceanimalsrecomp-pc",
  "spiderman-2002-pc-pc",
  "splatpc-splatoon-native-pc-port-pc",
  "srw64-recomp-pc",
  "ssbu-recomp-pc",
  "star-fox-64-starship",
  "starwars-renegadesquadron-pc-pc",
  "stuntman-pc-pc",
  "super-mario-64-pc",
  "super-mario-odyssey-decomp",
  "super-odyssey-pc-recomp-pc",
  "supermedo-wet-recomp",
  "swaymun-ac-recomp-pc",
  "switch2-recomp-pc",
  "swrots-pc-pc",
  "swsh-recomp-pc",
  "technicallycomputers-klonoa-door-to-phantomile",
  "technicallycomputers-marvel-vs-capcom-clash-of-super-heroes-recomp",
  "technicallycomputers-metal-slug-x-recomp",
  "technicallycomputers-street-fighter-alpha-3-recomp",
  "technicallycomputers-twistedmetal4recomp",
  "tekrantgaming-earthworm-jim-hd-recompiled",
  "tekrantgaming-king-kong-recompiled",
  "terrariaogc-pc",
  "tgp482-black-xberecomp-pc",
  "tgp482-scda-xberecomp",
  "thatguymcd-glover-r",
  "thatguymcd-rocket-r",
  "the-darkness-recomp",
  "the-last-guardian-definitive-pc",
  "the-last-guardian-pc",
  "the-order-1886-pc-port-pc",
  "thps2-cumulative-patch-pc",
  "timftw21-burnout2-recompilation",
  "tk22-26-jetforcegemini-recomp",
  "tka-pc-port-pc",
  "tlou-remastered-pc-pc",
  "tmb_recomp-pc",
  "tmnt-turtles-in-time-reshelled-recompiled-pc",
  "tokyo-jungle-recomp-pc",
  "tony-hawks-project-8-recomp",
  "tsukihime-native-pc-port-pc",
  "tsukire-pc-port-pc",
  "twisted-metal-2012-recomp-pc",
  "ufc4-pc-port-pc",
  "ultratears-pc",
  "uncharted-nathan-drake-collection-pc",
  "uncharted-the-nathan-drake-collection-pc-port-pc",
  "unchiga-yugiohforbiddenmemoriesrecomp",
  "underdecoded-gen2recomped",
  "unicorn_overlord_pc-pc",
  "urban-reign-pc",
  "vandal-hearts-pc",
  "voldorium-pc",
  "wario-land-shake-it-native-pc-pc",
  "wg3d-recomp-pc",
  "whompay-fncreborn",
  "wipeout-rewrite-pc",
  "wipeout_pc-pc",
  "wivi514-dead-rising-2-case-west-xenon-recomp",
  "wivi514-dead-rising-2-case-zero-xenon-recomp",
  "worlddriverchampionship-recomp-pc",
  "wwe-allstars-recomp-pc",
  "xmd-recompiled-pc",
  "yakuza-kenzan-recomp-pc",
  "yestermester-thesimpsonsgamerecomp",
  "zaps166-nfsiise",
  "zelda-64-recompiled",
  "zelda-alttp-zelda3",
  "zelda-botw-switch-decomp",
  "zelda-twilight-princess-dusklight",
  "zelda-wind-waker-hd-pc",
  "zeldaret-tmc-pc",
  "zombies-ate-my-neighbors-pc-port-pc"
];
const LOCAL_COVERS_SET = new Set(LOCAL_COVERS_MANIFEST);

const PORTS_DATABASE = [
  {
    "id": "ffx-recomp-pc",
    "nome": "Final Fantasy X",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCES-50490",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Squall1904/ffx-recomp",
    "repoUrl": "https://github.com/Squall1904/ffx-recomp",
    "descricao": "Native PC port of Final Fantasy X (PS2, European/International, all five languages: English, French, German, Italian, Spanish), built from your own disc. No game files included.",
    "termoBuscaCapa": "Final Fantasy X",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T12:20:29Z",
    "stars": 265,
    "versaoPadrao": "v1.0.17",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "eidos-pc",
    "nome": "Eidos",
    "console": "NDS",
    "consoleNome": "Nintendo DS",
    "codigoJogo": "NDS-EIDOS",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Project-Holon/eidos",
    "repoUrl": "https://github.com/Project-Holon/eidos",
    "descricao": "Native PC port of Pokemon Black and White, built on aletheia",
    "termoBuscaCapa": "Eidos",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T02:20:42Z",
    "stars": 260,
    "versaoPadrao": "v0.3.2",
    "tags": [
      "NDS",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "alliance-redial-pc",
    "nome": "Alliance Redial",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "XBOX-ALLIANCERE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Stargate-Redial/alliance-redial",
    "repoUrl": "https://github.com/Stargate-Redial/alliance-redial",
    "descricao": "Stargate SG-1: The Alliance, the unreleased 2005 Xbox game, playable on PC. Native Windows port on UT2004 (OldUnreal): up to 4K, widescreen FOV, mouse & keyboard or controller, online multiplayer with bots, auto-updates.",
    "termoBuscaCapa": "Alliance Redial",
    "capaManual": null,
    "dataAtualizacao": "2026-12-17T14:06:08Z",
    "stars": 100,
    "versaoPadrao": "v0.2.3",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível"
    ]
  },
  {
    "id": "emblemweave-pc",
    "nome": "EmblemWeave",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "PC-EMBLEMWEAV",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "XiONDiGiTaL/EmblemWeave",
    "repoUrl": "https://github.com/XiONDiGiTaL/EmblemWeave",
    "descricao": "A feature-rich recompilation launcher for Fire Emblem: Fortune's Weave, with integrated mod management and in-game enhancements.",
    "termoBuscaCapa": "EmblemWeave",
    "capaManual": null,
    "dataAtualizacao": "2026-12-19T16:45:04Z",
    "stars": 221,
    "versaoPadrao": "v0.1.48-beta.1",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "island-pc",
    "nome": "Island",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "PC-ISLAND",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "deaconblue5/Island",
    "repoUrl": "https://github.com/deaconblue5/Island",
    "descricao": "An enhanced port of Super Mario World 2: Yoshi’s Island for Windows, Mac, Linux and Android, with an eventual transition to bit-exact decompilation.",
    "termoBuscaCapa": "Island",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T04:03:10Z",
    "stars": 93,
    "versaoPadrao": "v0.5.9",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "halo-3-reloaded-pc",
    "nome": "Halo 3 Reloaded",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "XBOX360-HALO3RELOA",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "madebyjordan/halo-3-reloaded",
    "repoUrl": "https://github.com/madebyjordan/halo-3-reloaded",
    "descricao": "Halo 3 Reloaded: the original Halo 3 (2007) on Windows, Mac and Linux, with bots, split-screen and online matchmaking. Part of Halo Reloaded.",
    "termoBuscaCapa": "Halo 3 Reloaded",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T01:19:54Z",
    "stars": 56,
    "versaoPadrao": "v1.0.0-beta.20",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "gunrun-pc",
    "nome": "GunRun",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "PC-GUNRUN",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "deaconblue5/GunRun",
    "repoUrl": "https://github.com/deaconblue5/GunRun",
    "descricao": "Fan project that recompiles the Metal Slug games into native PC programs, with widescreen, 60fps, HDR and training tools in one launcher. No ROMs included.",
    "termoBuscaCapa": "GunRun",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T13:48:44Z",
    "stars": 469,
    "versaoPadrao": "v1.0.7",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "infamous-port-pc",
    "nome": "Infamous",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCES-00220",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SamiEnazi/infamous-port",
    "repoUrl": "https://github.com/SamiEnazi/infamous-port",
    "descricao": "inFAMOUS (PS3) as a native PC program for Windows and Linux: Setup recompiles YOUR copy on your PC (static recompilation, Vulkan). No game files included.",
    "termoBuscaCapa": "Infamous",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T16:45:37Z",
    "stars": 259,
    "versaoPadrao": "v0.1.7",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "gta6-pc-port-launcher-pc",
    "nome": "Gta6 Launcher",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "PC-GTA6PCPORT",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "knottyapartme/gta6-pc-port-launcher",
    "repoUrl": "https://github.com/knottyapartme/gta6-pc-port-launcher",
    "descricao": " GTA 6 Launcher & GTA 6 PC Port Launcher (VI Launcher) — Rust-powered Windows 10/11 installer, mod manager & server  browser for GTA VI / GTA 6 PC ports. SHA-256 verified installs, one-click Download Now, profiles, repair & mod load  order. GTA6 PC launcher, GTA 6 installer, GTA VI mod launcher.",
    "termoBuscaCapa": "Gta6 Launcher",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T18:25:41Z",
    "stars": 323,
    "versaoPadrao": "2.3.1",
    "tags": [
      "PC",
      "AutoDiscover",
      "Rust"
    ]
  },
  {
    "id": "zarathosrecomp-pc",
    "nome": "ZarathosRecomp",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21306",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "johnatan28/ZarathosRecomp",
    "repoUrl": "https://github.com/johnatan28/ZarathosRecomp",
    "descricao": "ZarathosRecomp — Ghost Rider (PS2) Native PC Port & Static Recompilation using Ghidra, REA, and PS2Recomp",
    "termoBuscaCapa": "ZarathosRecomp",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T16:32:56Z",
    "stars": 13,
    "versaoPadrao": "v0.1.1",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "mksm-pc",
    "nome": "MKSM",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "PS2-MKSM",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "lagando/MKSM",
    "repoUrl": "https://github.com/lagando/MKSM",
    "descricao": "Static recompilation of Mortal Kombat: Shaolin Monks (PS2) to native PC code with PS2Recomp. With RPG mode and 68 characters (experimental). Vulkan GS renderer, VU1 JIT. No game data included: bring your own copy.",
    "termoBuscaCapa": "MKSM",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T00:55:18Z",
    "stars": 10,
    "versaoPadrao": "v2.2.1",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "outrun-online-arcade-xbla-pc-recomp-pc",
    "nome": "OutRun Online Arcade",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "58410968",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "CaiusCodes/Outrun-Online-Arcade-XBLA-PC-Recomp",
    "repoUrl": "https://github.com/CaiusCodes/Outrun-Online-Arcade-XBLA-PC-Recomp",
    "descricao": "Native Windows PC recompilation of OutRun Online Arcade (Xbox 360/XBLA) using ReXGlue. Requires your own copy.",
    "termoBuscaCapa": "OutRun Online Arcade",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T02:58:48Z",
    "stars": 84,
    "versaoPadrao": "v0.9.6",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "sotc-port-pc",
    "nome": "Shadow Of The Colossus",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "PS4-SOTCPORT",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SulphurS16/SOTC-Port",
    "repoUrl": "https://github.com/SulphurS16/SOTC-Port",
    "descricao": "An unofficial native PC port of Shadow of the Colossus (PS4, 2018) for Windows. You need your own copy of the game.",
    "termoBuscaCapa": "Shadow Of The Colossus",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T09:28:01Z",
    "stars": 210,
    "versaoPadrao": "v0.1.5",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "Rust"
    ]
  },
  {
    "id": "iss-port-pc",
    "nome": "InFAMOUS Second Son",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00004",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SulphurS16/ISS-Port",
    "repoUrl": "https://github.com/SulphurS16/ISS-Port",
    "descricao": "An unofficial native PC port of inFAMOUS Second Son (PS4) for Windows. You need your own copy of the game.",
    "termoBuscaCapa": "InFAMOUS Second Son",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T09:47:01Z",
    "stars": 55,
    "versaoPadrao": "v0.1.4",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "Rust"
    ]
  },
  {
    "id": "astroport-deluxe-pc",
    "nome": "Astro Bot",
    "console": "PS5",
    "consoleNome": "PlayStation 5",
    "codigoJogo": "PPSA21567",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "mauroalvare/astroport-deluxe",
    "repoUrl": "https://github.com/mauroalvare/astroport-deluxe",
    "descricao": "Unofficial PC port of Astro Bot for Windows and Linux: faster, with HDR, 21:9 and 32:9, and a launcher in ten languages. Based on AstroHybrid.",
    "termoBuscaCapa": "Astro Bot",
    "capaManual": null,
    "dataAtualizacao": "2026-12-28T12:42:44Z",
    "stars": 12,
    "versaoPadrao": "v1.0.1",
    "tags": [
      "PS5",
      "AutoDiscover",
      "Binário Disponível",
      "C#"
    ]
  },
  {
    "id": "resistance-fall-of-man-pc-recomp-pc",
    "nome": "Resistance Fall Of Man",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCES-00001",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Simon3Sarkis/resistance-fall-of-man-pc-recomp",
    "repoUrl": "https://github.com/Simon3Sarkis/resistance-fall-of-man-pc-recomp",
    "descricao": "Resistance: Fall of Man (2006, PS3) native PC port by static recompilation, for Windows and Steam Deck. Bring your own copy of the game: no game files included. Discord: https://discord.gg/Sg44WznyF8",
    "termoBuscaCapa": "Resistance Fall Of Man",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T02:20:59Z",
    "stars": 122,
    "versaoPadrao": "v1.0.7",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "project-tourline-5-pc",
    "nome": "Project Tourline 5",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCUS-98114",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mathewdouglas/Project-Tourline-5",
    "repoUrl": "https://github.com/mathewdouglas/Project-Tourline-5",
    "descricao": "Gran Turismo 5: unofficial playable PC port (static recompilation), with 60 FPS, DLSS/FSR 3.1, and hardware DXR ray tracing",
    "termoBuscaCapa": "Project Tourline 5",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T03:45:35Z",
    "stars": 110,
    "versaoPadrao": "v0.9.2",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "killzone-hd-pc-recomp-pc",
    "nome": "Killzone Hd",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCES-01743",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Simon3Sarkis/killzone-hd-pc-recomp",
    "repoUrl": "https://github.com/Simon3Sarkis/killzone-hd-pc-recomp",
    "descricao": "Killzone HD (2012, PS3) native PC port by static recompilation, for Windows and Steam Deck. Bring your own copy of the game: no game files included. Discord: https://discord.gg/Sg44WznyF8",
    "termoBuscaCapa": "Killzone Hd",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T20:56:36Z",
    "stars": 78,
    "versaoPadrao": "v1.0.8",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "puppeteer-recompiled-pc",
    "nome": "Puppeteer",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCES-00935",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "MrBrentSke/Puppeteer-Recompiled",
    "repoUrl": "https://github.com/MrBrentSke/Puppeteer-Recompiled",
    "descricao": "Puppeteer: Recompiled is an unofficial native PC port of the 2013 PS3 game, by MrBrenske. 60 fps, up to 4K, theatre lighting, mouse, keyboard and controller support. Work in progress. No game files included: bring your own copy.",
    "termoBuscaCapa": "Puppeteer",
    "capaManual": null,
    "dataAtualizacao": "2026-12-27T22:27:49Z",
    "stars": 41,
    "versaoPadrao": "v0.1.5",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "twisted-metal-2012-pc-recomp-pc",
    "nome": "Twisted Metal 2012",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCUS-98106",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Simon3Sarkis/twisted-metal-2012-pc-recomp",
    "repoUrl": "https://github.com/Simon3Sarkis/twisted-metal-2012-pc-recomp",
    "descricao": "Twisted Metal (2012, PS3) native PC port by static recompilation. Bring your own copy of the game: no game files included. Discord: https://discord.gg/Sg44WznyF8",
    "termoBuscaCapa": "Twisted Metal 2012",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T16:07:35Z",
    "stars": 29,
    "versaoPadrao": "v1.0.4",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "anachronic-pc",
    "nome": "Anachronic",
    "console": "XONE",
    "consoleNome": "Xbox Series X/S",
    "codigoJogo": "XONE-ANACHRONIC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "anachronic-build/anachronic",
    "repoUrl": "https://github.com/anachronic-build/anachronic",
    "descricao": "Install Anachronic (by LITH) continues from VODKA 0.9.2 (by skuza) for the GTA VI PC port. It is a standalone Windows x64 fork of larp, an Xbox Series compatibility layer, and runs the title from a copy you supply. The goal is better CPU performance in crowded areas, especially on lower-end processors, without cutting visual fidelity.",
    "termoBuscaCapa": "Anachronic",
    "capaManual": null,
    "dataAtualizacao": "2026-12-24T22:40:49Z",
    "stars": 30,
    "versaoPadrao": "anachronic",
    "tags": [
      "XONE",
      "AutoDiscover",
      "Binário Disponível",
      "Rust"
    ]
  },
  {
    "id": "ghwor-ultimate-edition-pc",
    "nome": "GHWoR Ultimate Edition",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "XBOX360-GHWORULTIM",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ElGuslml/GHWoR-Ultimate-Edition",
    "repoUrl": "https://github.com/ElGuslml/GHWoR-Ultimate-Edition",
    "descricao": "Guitar Hero: Warriors of Rock (Xbox 360) recompiled to run natively on PC. Xbox 360 guitars, up to 240 FPS, ultrawide, achievements, DLC read from your own folder, and a launcher that installs the game from your own ISO.",
    "termoBuscaCapa": "GHWoR Ultimate Edition",
    "capaManual": null,
    "dataAtualizacao": "2026-12-28T10:46:14Z",
    "stars": 208,
    "versaoPadrao": "v2.5.0",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "fcip-xexrecomp-pc",
    "nome": "FCIP XEXRecomp",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "XBOX360-FCIPXEXREC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TGP482/FCIP-XEXRecomp",
    "repoUrl": "https://github.com/TGP482/FCIP-XEXRecomp",
    "descricao": "An unofficial PC port of Far Cry Instincts: Predator via static recompilation.",
    "termoBuscaCapa": "FCIP XEXRecomp",
    "capaManual": null,
    "dataAtualizacao": "2026-12-28T03:42:55Z",
    "stars": 132,
    "versaoPadrao": "V3",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "halo2-decompiled-pc",
    "nome": "Halo2 Decompiled",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "XBOX-HALO2DECOM",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "kirklandsig/halo2-decompiled",
    "repoUrl": "https://github.com/kirklandsig/halo2-decompiled",
    "descricao": "Halo 2 decompilation (decomp) for the original Xbox: a matching decompilation of the retail game into C/C++ source, rebuilt byte for byte, toward native PC, Linux and handheld ports. Contributors welcome. Source only; bring your own disc.",
    "termoBuscaCapa": "Halo2 Decompiled",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T10:29:55Z",
    "stars": 291,
    "versaoPadrao": "port-test-windows-2027-01-02b",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "newblitz-pc",
    "nome": "Newblitz",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "N64-NEWBLITZ",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "blitzrecomp/newblitz",
    "repoUrl": "https://github.com/blitzrecomp/newblitz",
    "descricao": "New Blitz 2027: NFL Blitz 2000 rebuilt to run natively (N64Recomp). Bring your own cartridge.",
    "termoBuscaCapa": "Newblitz",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T08:40:44Z",
    "stars": 14,
    "versaoPadrao": "v1.1.8",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "celosia-pc",
    "nome": "Celosia",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97472",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "HenryKun55/celosia",
    "repoUrl": "https://github.com/HenryKun55/celosia",
    "descricao": "Native port of Shadow of the Colossus (PS2) to macOS and PS Vita: static recompilation with PS2Recomp, a native Metal/OpenGL renderer, and a decompilation in progress",
    "termoBuscaCapa": "Celosia",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T23:15:34Z",
    "stars": 124,
    "versaoPadrao": "v0.7.0",
    "tags": [
      "PS2",
      "AutoDiscover",
      "C++"
    ]
  },
  {
    "id": "metropolismania-pc-pc",
    "nome": "Metropolismania",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20377",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "koaque/Metropolismania-PC",
    "repoUrl": "https://github.com/koaque/Metropolismania-PC",
    "descricao": "Metropolismania PC: a native PC port of Metropolismania (PS2) by static recompilation with PS2Recomp. Bring your own disc.",
    "termoBuscaCapa": "Metropolismania",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T12:37:57Z",
    "stars": 11,
    "versaoPadrao": "v1.1.1",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "kessen2-recomp-pc",
    "nome": "Kessen2",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20275",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "nacholuver1/Kessen2-Recomp",
    "repoUrl": "https://github.com/nacholuver1/Kessen2-Recomp",
    "descricao": "Kessen II (PS2) static recompilation to native PC, built with PS2Recomp. Bring your own disc. AI-assisted.",
    "termoBuscaCapa": "Kessen2",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T12:29:05Z",
    "stars": 10,
    "versaoPadrao": "v1.0.5",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "sonic06-recomp-pc",
    "nome": "Sonic The Hedgehog",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLES-00028",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "solvaris-studio/sonic06-recomp",
    "repoUrl": "https://github.com/solvaris-studio/sonic06-recomp",
    "descricao": "Soleanna (sonic06-recomp): an unofficial PC port of Sonic the Hedgehog (2006), PS3 version, by static recompilation. No game files included: the launcher builds it from your own disc.",
    "termoBuscaCapa": "Sonic The Hedgehog",
    "capaManual": null,
    "dataAtualizacao": "2026-11-27T20:33:45Z",
    "stars": 29,
    "versaoPadrao": "v0.4.0",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C#"
    ]
  },
  {
    "id": "orbitalspcrecomp-pc",
    "nome": "Orbitals",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "PC-ORBITALSPC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Dimi-Sama/OrbitalsPCRecomp",
    "repoUrl": "https://github.com/Dimi-Sama/OrbitalsPCRecomp",
    "descricao": "Liftoff — an unofficial native PC port of Orbitals (Windows, Linux, Steam Deck) by static recompilation, built on SwitchRecomp by MZ Labs. Bring your own copy.",
    "termoBuscaCapa": "Orbitals",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T19:37:04Z",
    "stars": 299,
    "versaoPadrao": "v0.2.3",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "gran-turismo-4-regpu-pc",
    "nome": "Gran Turismo 4 ReGPU",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "PC-GRANTURISM",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "zer0ducksgiven/Gran-Turismo-4-ReGPU",
    "repoUrl": "https://github.com/zer0ducksgiven/Gran-Turismo-4-ReGPU",
    "descricao": "Native Windows port of Gran Turismo 4, built on the gt4-decomp decompilation. No game data included.",
    "termoBuscaCapa": "Gran Turismo 4 ReGPU",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T12:18:45Z",
    "stars": 127,
    "versaoPadrao": "v1.0.1",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "alien-trilogy-enhanced-version-pc",
    "nome": "Alien Trilogy",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00007",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Atlantean98/Alien-Trilogy-Enhanced-Version",
    "repoUrl": "https://github.com/Atlantean98/Alien-Trilogy-Enhanced-Version",
    "descricao": "Alien Trilogy: Enhanced Version - a native Windows port of Alien Trilogy (1996) with new modes. Bring your own PS1 disc; no game files included.",
    "termoBuscaCapa": "Alien Trilogy",
    "capaManual": null,
    "dataAtualizacao": "2026-12-23T16:43:14Z",
    "stars": 73,
    "versaoPadrao": "v0.9.9-beta",
    "tags": [
      "PS1",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "roguesquadron64recomp-pc",
    "nome": "RogueSquadron64Recomp",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "N64-ROGUESQUAD",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "MikeSemicolonD/RogueSquadron64Recomp",
    "repoUrl": "https://github.com/MikeSemicolonD/RogueSquadron64Recomp",
    "descricao": "A fully playable (AI assisted) static recompilation of Star Wars: Rogue Squadron on N64 for Windows 10, Linux, MacOS & Android",
    "termoBuscaCapa": "RogueSquadron64Recomp",
    "capaManual": null,
    "dataAtualizacao": "2026-12-25T15:56:37Z",
    "stars": 170,
    "versaoPadrao": "v1.0.6",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "redivivus-pc",
    "nome": "Redivivus",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "PC-REDIVIVUS",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "jaenster/redivivus",
    "repoUrl": "https://github.com/jaenster/redivivus",
    "descricao": "Diablo II (Diablo 2) 1.14d decompilation: the shipped Game.exe recovered as C++ source that builds. Not a reimplementation.",
    "termoBuscaCapa": "Redivivus",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T00:59:35Z",
    "stars": 166,
    "versaoPadrao": "linux-0.1.0",
    "tags": [
      "PC",
      "AutoDiscover",
      "C++"
    ]
  },
  {
    "id": "vp2s_recomp-pc",
    "nome": "VP2S",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21452",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TheBozos/VP2S_Recomp",
    "repoUrl": "https://github.com/TheBozos/VP2S_Recomp",
    "descricao": "Native PC port of Valkyrie Profile 2: Silmeria (USA, SLUS-21452) by static recompilation with PS2Recomp: native renderer and audio, no GS/VU1/SPU2 emulation. No game data or keys included.",
    "termoBuscaCapa": "VP2S",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T14:27:15Z",
    "stars": 74,
    "versaoPadrao": "v0.1.25",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "gtav-nx-pc",
    "nome": "Gtav Nx",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "Switch-GTAVNX",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "LoLrD/gtav-nx",
    "repoUrl": "https://github.com/LoLrD/gtav-nx",
    "descricao": "GTA V (Xbox 360, TU27) static recompilation for the Nintendo Switch with ReXGlue",
    "termoBuscaCapa": "Gtav Nx",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T01:24:10Z",
    "stars": 194,
    "versaoPadrao": "v0.4.0",
    "tags": [
      "Switch",
      "AutoDiscover",
      "C++"
    ]
  },
  {
    "id": "shizzox-pc",
    "nome": "ShizzoX",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "XBOX-SHIZZOX",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "NoRain211/ShizzoX",
    "repoUrl": "https://github.com/NoRain211/ShizzoX",
    "descricao": "Native Windows port of an Xbox game, built by static recompilation with a hand-written runtime. Requires your own copy of the game.",
    "termoBuscaCapa": "ShizzoX",
    "capaManual": null,
    "dataAtualizacao": "2026-11-28T07:54:03Z",
    "stars": 297,
    "versaoPadrao": "v0.8.1",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "shizzo2u-pc",
    "nome": "Shizzo2U",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "XBOX-SHIZZO2U",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "NoRain211/Shizzo2U",
    "repoUrl": "https://github.com/NoRain211/Shizzo2U",
    "descricao": "Native Windows port of an Xbox game, built by static recompilation with a hand-written runtime. Requires your own copy of the game.",
    "termoBuscaCapa": "Shizzo2U",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T05:59:06Z",
    "stars": 165,
    "versaoPadrao": "v0.9.0",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "shizzo3-pc",
    "nome": "Shizzo3",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "XBOX-SHIZZO3",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "NoRain211/Shizzo3",
    "repoUrl": "https://github.com/NoRain211/Shizzo3",
    "descricao": "Native Windows port of an Xbox game, built by static recompilation with a hand-written runtime. Requires your own copy of the game.",
    "termoBuscaCapa": "Shizzo3",
    "capaManual": null,
    "dataAtualizacao": "2026-12-25T12:10:01Z",
    "stars": 89,
    "versaoPadrao": "v0.9.0",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "medievil-dans-revival-pc",
    "nome": "Medievil Dans Revival",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA11227",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "BevelTipDrip/medievil-dans-revival",
    "repoUrl": "https://github.com/BevelTipDrip/medievil-dans-revival",
    "descricao": "This is a port for the 2019 MediEvil PS4 Remake for the PC & Steamdeck ( Linux / Windows ). The goal of this project is to optimize performance to the highest degree possible. The project can currently exceed 60 FPS on steam deck, and hold 60 in the heaviest areas. DLSS, custom Glyphs, Mouse input, HDR, native PC menus, and more.",
    "termoBuscaCapa": "Medievil Dans Revival",
    "capaManual": null,
    "dataAtualizacao": "2026-12-18T02:17:20Z",
    "stars": 150,
    "versaoPadrao": "v2.5.4",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "reflourished-darwin-pc",
    "nome": "Reflourished Darwin",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "PC-REFLOURISH",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "oenderg/Reflourished-Darwin",
    "repoUrl": "https://github.com/oenderg/Reflourished-Darwin",
    "descricao": "PvZ2: Reflourished native port for iPhone, iPad, Mac and Windows",
    "termoBuscaCapa": "Reflourished Darwin",
    "capaManual": null,
    "dataAtualizacao": "2026-12-22T23:23:57Z",
    "stars": 141,
    "versaoPadrao": "v1.5.8",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "gta6-pc-port-archive-pc",
    "nome": "GTA6 Archive",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "PC-GTA6PCPORT",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Guernica4u/GTA6-PC-Port-Archive",
    "repoUrl": "https://github.com/Guernica4u/GTA6-PC-Port-Archive",
    "descricao": "An archive of information about the Greater Toronto Area ",
    "termoBuscaCapa": "GTA6 Archive",
    "capaManual": null,
    "dataAtualizacao": "2026-12-14T03:24:46Z",
    "stars": 107,
    "versaoPadrao": "launcher-v1.14.1",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "Rust"
    ]
  },
  {
    "id": "dead-aim-pc-port-public-pc",
    "nome": "Dead Aim Public",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20669",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "haaisexyz/dead-aim-pc-port-public",
    "repoUrl": "https://github.com/haaisexyz/dead-aim-pc-port-public",
    "descricao": "Fan-made native Windows port of Resident Evil: Dead Aim (PS2). Requires your own original disc image. No game data included.",
    "termoBuscaCapa": "Dead Aim Public",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T19:51:34Z",
    "stars": 57,
    "versaoPadrao": "v1.3.6",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "psnap-3ds-pc",
    "nome": "Psnap 3ds",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "N64-PSNAP3DS",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "xXDankeyKongXx/psnap-3ds",
    "repoUrl": "https://github.com/xXDankeyKongXx/psnap-3ds",
    "descricao": "Native 3DS port of Pokemon Snap (N64Recomp). No game data included.",
    "termoBuscaCapa": "Psnap 3ds",
    "capaManual": null,
    "dataAtualizacao": "2026-10-27T06:52:49Z",
    "stars": 18,
    "versaoPadrao": "v38",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "n64recomp-x-pc",
    "nome": "N64Recomp X",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "N64-N64RECOMPX",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TechProGabe/N64Recomp-X",
    "repoUrl": "https://github.com/TechProGabe/N64Recomp-X",
    "descricao": "N64Recomp-X",
    "termoBuscaCapa": "N64Recomp X",
    "capaManual": null,
    "dataAtualizacao": "2026-11-08T14:54:21Z",
    "stars": 16,
    "versaoPadrao": "v1-experimental",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "catherine-full-body-pc-pc",
    "nome": "Catherine Full Body",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA14836",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "saulob/catherine-full-body-pc",
    "repoUrl": "https://github.com/saulob/catherine-full-body-pc",
    "descricao": "Catherine: Full Body native PC port for Windows and Linux/Steam Deck, with up to 240 FPS, online multiplayer, Brazilian Portuguese translation, TRG launcher and modern graphics options",
    "termoBuscaCapa": "Catherine Full Body",
    "capaManual": null,
    "dataAtualizacao": "2026-12-24T02:33:09Z",
    "stars": 85,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "gowc-pc-pc",
    "nome": "Gowc",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCUS-98229",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Supermedo/gowc-pc",
    "repoUrl": "https://github.com/Supermedo/gowc-pc",
    "descricao": "Native PC port of God of War and God of War II from the PS3 God of War Collection, decompiled to C++. Bring your own copy. https://discord.gg/2uVGhvhZNQ",
    "termoBuscaCapa": "Gowc",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T00:40:35Z",
    "stars": 285,
    "versaoPadrao": "v0.1.18",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "motorstorm-apocalypse-recomp-pc",
    "nome": "Motorstorm Apocalypse",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCES-00484",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "nynjardin/motorstorm-apocalypse-recomp",
    "repoUrl": "https://github.com/nynjardin/motorstorm-apocalypse-recomp",
    "descricao": "Native PC port of MotorStorm: Apocalypse (PS3) by static recompilation with ps3recomp. No game or firmware files in the repository.",
    "termoBuscaCapa": "Motorstorm Apocalypse",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T01:03:18Z",
    "stars": 40,
    "versaoPadrao": "v0.8.6",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "wg3d-recomp-pc",
    "nome": "Wayne Gretzky's 3D Hockey (Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NWGE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "geno55/wg3d-recomp",
    "repoUrl": "https://github.com/geno55/wg3d-recomp",
    "descricao": "Port nativo para PC de Wayne Gretzky's 3D Hockey (N64) via recompilação estática com N64Recomp.",
    "termoBuscaCapa": "Wayne_Gretzky's_3D_Hockey",
    "capaManual": null,
    "dataAtualizacao": "2026-10-25T19:47:07Z",
    "stars": 10,
    "versaoPadrao": "v0.8.1",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "mgs-snakes-pc",
    "nome": "Metal Gear Solid: The Twin Snakes (MGS Snakes)",
    "console": "GC",
    "consoleNome": "Nintendo GameCube",
    "codigoJogo": "GGSEA4",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "gminustwo/mgs-snakes",
    "repoUrl": "https://github.com/gminustwo/mgs-snakes",
    "descricao": "Port nativo para PC de Metal Gear Solid: The Twin Snakes (GameCube) via recompilação estática. Requer imagem do disco original.",
    "termoBuscaCapa": "Metal_Gear_Solid:_The_Twin_Snakes",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T20:46:58Z",
    "stars": 455,
    "versaoPadrao": "v2.0.1",
    "tags": [
      "GC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "alien-trilogy-remastered-pc",
    "nome": "Alien Trilogy (Remastered PC Port)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00007",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Atlantean98/Alien-Trilogy-Remastered",
    "repoUrl": "https://github.com/Atlantean98/Alien-Trilogy-Remastered",
    "descricao": "Alien Trilogy: Remastered — port nativo para Windows do clássico de PS1 (1996) com novos modos e melhorias visuais. Requer disco próprio.",
    "termoBuscaCapa": "Alien_Trilogy",
    "capaManual": null,
    "dataAtualizacao": "2026-12-23T16:43:14Z",
    "stars": 73,
    "versaoPadrao": "v0.9.9-beta",
    "tags": [
      "PS1",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "fm3-regpu-pc",
    "nome": "Forza Motorsport 3 (FM3 ReGPU)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "4D53084D",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "braaap-stututu/FM3-ReGPU",
    "repoUrl": "https://github.com/braaap-stututu/FM3-ReGPU",
    "descricao": "Recompilação em desenvolvimento de Forza Motorsport 3 (Xbox 360) utilizando ReGPU e XenonRecomp.",
    "termoBuscaCapa": "Forza_Motorsport_3",
    "capaManual": null,
    "dataAtualizacao": "2026-12-18T19:38:02Z",
    "stars": 17,
    "versaoPadrao": "v0.46.6-beta",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "dc_recomp-pc",
    "nome": "Dark Cloud (DC Recomp)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97111",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TheBozos/DC_Recomp",
    "repoUrl": "https://github.com/TheBozos/DC_Recomp",
    "descricao": "Recompilação estática de Dark Cloud (PS2, NTSC-U SCUS-97111) utilizando PS2Recomp.",
    "termoBuscaCapa": "Dark_Cloud",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T21:09:31Z",
    "stars": 29,
    "versaoPadrao": "v0.12.0",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "shiningforceneo-recomp-pc",
    "nome": "Shining Force Neo (Recomp)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21206",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Anyelou/ShiningForceNeo-Recomp",
    "repoUrl": "https://github.com/Anyelou/ShiningForceNeo-Recomp",
    "descricao": "Port nativo para PC de Shining Force Neo (PS2) via PS2Recomp com resolução até 3x, 16:9/21:9 ultrawide e 60 FPS.",
    "termoBuscaCapa": "Shining_Force_Neo",
    "capaManual": null,
    "dataAtualizacao": "2026-12-27T16:58:54Z",
    "stars": 19,
    "versaoPadrao": "v1.02",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "motorstormaeps2recomp-pc",
    "nome": "MotorStorm: Arctic Edge (PS2 Recomp)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97654",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "KushagraSingh78/MotorStormAEPS2Recomp",
    "repoUrl": "https://github.com/KushagraSingh78/MotorStormAEPS2Recomp",
    "descricao": "Recompilação estática de MotorStorm: Arctic Edge (PS2) com runtime PS2Recomp customizado, 60/120 FPS e suporte widescreen 16:9.",
    "termoBuscaCapa": "MotorStorm:_Arctic_Edge",
    "capaManual": null,
    "dataAtualizacao": "2026-12-03T16:47:28Z",
    "stars": 31,
    "versaoPadrao": "v0.6.0HF",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "god-of-war-sons-of-sparta-pc-pc",
    "nome": "God of War: Sons of Sparta (Native PC Port)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA57767",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "saulob/god-of-war-sons-of-sparta-pc",
    "repoUrl": "https://github.com/saulob/god-of-war-sons-of-sparta-pc",
    "descricao": "Port nativo para PC de God of War: Sons of Sparta (PS4) para Windows e Linux com instalação direta de PKG e launcher TRG.",
    "termoBuscaCapa": "God_of_War:_Sons_of_Sparta",
    "capaManual": null,
    "dataAtualizacao": "2026-12-27T23:20:24Z",
    "stars": 163,
    "versaoPadrao": "v0.3.1",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "dot-hack-versus-port-pc",
    "nome": ".hack//Versus (Native PC Port)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLJS-93008",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "joseflores-dev/dot-hack-versus-port",
    "repoUrl": "https://github.com/joseflores-dev/dot-hack-versus-port",
    "descricao": "Port nativo de .hack//Versus (PS3) para Windows e Android via recompilação estática com ps3recomp.",
    "termoBuscaCapa": ".hack//Versus",
    "capaManual": null,
    "dataAtualizacao": "2026-12-21T01:29:07Z",
    "stars": 15,
    "versaoPadrao": "v0.4.9-windows",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "opengp-pc",
    "nome": "Mario Kart Arcade GP & GP 2 (OpenGP)",
    "console": "GC",
    "consoleNome": "GameCube",
    "codigoJogo": "GGPE02",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "OpenGP-dev/OpenGP",
    "repoUrl": "https://github.com/OpenGP-dev/OpenGP",
    "descricao": "Port nativo para PC de Mario Kart Arcade GP e GP 2 via recompilação estática. Requer imagens originais dos discos.",
    "termoBuscaCapa": "Mario_Kart_Arcade_GP",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T09:43:52Z",
    "stars": 130,
    "versaoPadrao": "v1.1.4",
    "tags": [
      "GC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "sonic-riders-recomp-pc",
    "nome": "Sonic Riders (PC Recomp)",
    "console": "GC",
    "consoleNome": "GameCube",
    "codigoJogo": "GXEE8P",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "teclilla18/sonic-riders-recomp",
    "repoUrl": "https://github.com/teclilla18/sonic-riders-recomp",
    "descricao": "Port nativo de Sonic Riders (GameCube) para Windows, Linux e Steam Deck construído a partir da imagem original do disco.",
    "termoBuscaCapa": "Sonic_Riders",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T03:59:52Z",
    "stars": 132,
    "versaoPadrao": "v0.16.10",
    "tags": [
      "GC",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "otherm-recomp-pc",
    "nome": "Metroid: Other M (OtherM Recomp)",
    "console": "WII",
    "consoleNome": "Nintendo Wii",
    "codigoJogo": "R3OE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "gminustwo/otherm-recomp",
    "repoUrl": "https://github.com/gminustwo/otherm-recomp",
    "descricao": "Metroid: Other M (Wii) recompilado estaticamente para rodar de forma nativa no PC e Steam Deck. Requer disco próprio.",
    "termoBuscaCapa": "Metroid:_Other_M",
    "capaManual": null,
    "dataAtualizacao": "2026-12-19T19:04:48Z",
    "stars": 180,
    "versaoPadrao": "v1.0.7",
    "tags": [
      "GC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "soulcaliburiii_recomp-pc",
    "nome": "Soulcalibur III (Recomp)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21216",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TheBozos/SoulCaliburIII_Recomp",
    "repoUrl": "https://github.com/TheBozos/SoulCaliburIII_Recomp",
    "descricao": "Recompilação estática de Soulcalibur III (PS2, USA) com PS2Recomp, configurações e ajustes nativos.",
    "termoBuscaCapa": "Soulcalibur_III",
    "capaManual": null,
    "dataAtualizacao": "2026-12-28T14:38:21Z",
    "stars": 60,
    "versaoPadrao": "v0.9.3",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "yakuza-kenzan-recomp-pc",
    "nome": "Ryu ga Gotoku Kenzan! (Yakuza Kenzan Recomp)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLJM-60064",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "IvanBarbosaFilho/Yakuza-Kenzan-Recomp",
    "repoUrl": "https://github.com/IvanBarbosaFilho/Yakuza-Kenzan-Recomp",
    "descricao": "Port nativo para Windows e Linux de Ryu ga Gotoku Kenzan! (PS3) com ps3recomp, Vulkan, tradução em inglês e 30/60/120 FPS.",
    "termoBuscaCapa": "Ryū_ga_Gotoku_Kenzan!",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T16:20:47Z",
    "stars": 104,
    "versaoPadrao": "V1.2.2",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "gta-stories-recompiled-pc",
    "nome": "GTA: Liberty & Vice City Stories (Stories Recompiled)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21423",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "batinium/gta-stories-recompiled",
    "repoUrl": "https://github.com/batinium/gta-stories-recompiled",
    "descricao": "GTA Liberty City Stories e Vice City Stories (PS2) recompilados para PC, Mac e Android, integrados com suporte a mods.",
    "termoBuscaCapa": "Grand_Theft_Auto:_Liberty_City_Stories",
    "capaManual": null,
    "dataAtualizacao": "2026-12-20T21:26:43Z",
    "stars": 172,
    "versaoPadrao": "v0.3.4",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "regaliant-pc",
    "nome": "Demon's Souls Remake (Regaliant PC)",
    "console": "PS5",
    "consoleNome": "PlayStation 5",
    "codigoJogo": "PPSA01341",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SulphurS16/Regaliant",
    "repoUrl": "https://github.com/SulphurS16/Regaliant",
    "descricao": "Port nativo não oficial para Windows de Demon's Souls (2020, remake de PS5). Executa sua própria cópia PPSA01341.",
    "termoBuscaCapa": "Demon's_Souls_(2020_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T09:35:28Z",
    "stars": 707,
    "versaoPadrao": "v0.3.4",
    "tags": [
      "PS5",
      "AutoDiscover",
      "Binário Disponível",
      "Rust"
    ]
  },
  {
    "id": "metroid-dread-recomp-pc",
    "nome": "Metroid Dread (Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "010093801237C000",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "yozander2009-stack/Metroid-Dread-Recomp",
    "repoUrl": "https://github.com/yozander2009-stack/Metroid-Dread-Recomp",
    "descricao": "Recompilação estática de Metroid Dread (Nintendo Switch) para Windows, Linux e Steam Deck. Requer dump próprio.",
    "termoBuscaCapa": "Metroid_Dread",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T03:42:04Z",
    "stars": 623,
    "versaoPadrao": "v0.8.1",
    "tags": [
      "Switch",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "cubic-heroes-pc",
    "nome": "3D Dot Game Heroes (Cubic.Heroes)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLUS-30490",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "irnutsmurt/Cubic.Heroes",
    "repoUrl": "https://github.com/irnutsmurt/Cubic.Heroes",
    "descricao": "Port nativo para Windows e Linux de 3D Dot Game Heroes (PS3, USA) via recompilação estática.",
    "termoBuscaCapa": "3D_Dot_Game_Heroes",
    "capaManual": null,
    "dataAtualizacao": "2026-12-06T16:32:46Z",
    "stars": 126,
    "versaoPadrao": "v0.2.0-beta.7",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "gr2port-pc",
    "nome": "Gravity Rush 2 (GR2port)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA03694",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "junminlee2004/GR2port",
    "repoUrl": "https://github.com/junminlee2004/GR2port",
    "descricao": "Port nativo completo para PC de Gravity Rush 2 (PS4) com suporte a Windows, Linux e macOS.",
    "termoBuscaCapa": "Gravity_Rush_2",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T12:51:22Z",
    "stars": 502,
    "versaoPadrao": "Pre-release-GR2port-2027-01-02-e9ca535f5523b864d6018baf387e4a3826af0657",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "openrac-pc",
    "nome": "Ratchet & Clank Series (OpenRAC)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97199",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "OpenRAC/OpenRAC",
    "repoUrl": "https://github.com/OpenRAC/OpenRAC",
    "descricao": "Descompilação de correspondência exata e port nativo para PC da série Ratchet & Clank (PS2).",
    "termoBuscaCapa": "Ratchet_&_Clank_(2002_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-29T05:34:49Z",
    "stars": 340,
    "versaoPadrao": "launcher-dev-develop",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "edgeoftimerecomp-pc",
    "nome": "Spider-Man: Edge of Time (Xbox 360 Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "415608B2",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "goliathret/EdgeOfTimeRecomp",
    "repoUrl": "https://github.com/goliathret/EdgeOfTimeRecomp",
    "descricao": "Port nativo para PC da versão Xbox 360 de Spider-Man: Edge of Time criado via recompilação estática.",
    "termoBuscaCapa": "Spider-Man:_Edge_of_Time",
    "capaManual": null,
    "dataAtualizacao": "2026-10-30T19:18:20Z",
    "stars": 571,
    "versaoPadrao": "v1.1",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "shadowofthecolossuspc-pc",
    "nome": "Shadow of the Colossus (PS2 Native Port)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97472",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "GenissonEmilio/ShadowOfTheColossusPC",
    "repoUrl": "https://github.com/GenissonEmilio/ShadowOfTheColossusPC",
    "descricao": "Port nativo para Linux, Windows e Android de Shadow of the Colossus (PS2 USA), baseado em Celosia/PS2Recomp.",
    "termoBuscaCapa": "Shadow_of_the_Colossus",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T13:08:46Z",
    "stars": 129,
    "versaoPadrao": "v1.2.46",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "gt5-recomp-pc",
    "nome": "Gran Turismo 5 (GT5 Recomp)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCES-00569",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "MormonFTP-hub/gt5-recomp",
    "repoUrl": "https://github.com/MormonFTP-hub/gt5-recomp",
    "descricao": "Port nativo para PC de Gran Turismo 5 (PS3) sobre ps3recomp. Requer disco próprio (BCES00569 / BCUS98114).",
    "termoBuscaCapa": "Gran_Turismo_5",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T18:15:39Z",
    "stars": 234,
    "versaoPadrao": "v1.6.4",
    "tags": [
      "PS3",
      "AutoDiscover",
      "C"
    ]
  },
  {
    "id": "issn_pc-pc",
    "nome": "inFAMOUS Second Son (Native PC Port)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00004",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Liondarkz/issn_pc",
    "repoUrl": "https://github.com/Liondarkz/issn_pc",
    "descricao": "Port nativo de inFAMOUS Second Son para PC (Windows, Vulkan), com FSR 4, DLSS, mouse 1:1 e suporte a controle. Requer dump próprio do jogo.",
    "termoBuscaCapa": "Infamous_Second_Son",
    "capaManual": null,
    "dataAtualizacao": "2026-11-12T15:12:11Z",
    "stars": 252,
    "versaoPadrao": "windows-v0.3.7.4",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "downhill-revived-pc",
    "nome": "Downhill Domination (Downhill Revived)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97177",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "skuza-oss/downhill-revived",
    "repoUrl": "https://github.com/skuza-oss/downhill-revived",
    "descricao": "Port nativo para PC de Downhill Domination (PS2) via descompilação de correspondência exata. Requer o disco original do jogo.",
    "termoBuscaCapa": "Downhill_Domination",
    "capaManual": null,
    "dataAtualizacao": "2026-12-22T00:59:49Z",
    "stars": 366,
    "versaoPadrao": "v0.9.0",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "marathonrecomp-pc",
    "nome": "Sonic the Hedgehog 2006 (Marathon Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "534507D6",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "sonicnext-dev/MarathonRecomp",
    "repoUrl": "https://github.com/sonicnext-dev/MarathonRecomp",
    "descricao": "Port nativo não oficial para PC da versão Xbox 360 de Sonic the Hedgehog (2006) através do processo de recompilação estática.",
    "termoBuscaCapa": "Sonic_the_Hedgehog_(2006_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-03T01:13:03Z",
    "stars": 1081,
    "versaoPadrao": "v1.0.1",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "pokemon-xd-pc-port-pc",
    "nome": "Pokémon XD: Gale of Darkness (Native PC Port)",
    "console": "GC",
    "consoleNome": "Nintendo GameCube",
    "codigoJogo": "GXXE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "imyourhuckleberryponcho/Pokemon-XD-PC-Port",
    "repoUrl": "https://github.com/imyourhuckleberryponcho/Pokemon-XD-PC-Port",
    "descricao": "Port nativo para PC de Pokémon XD: Gale of Darkness do Nintendo GameCube via recompilação estática.",
    "termoBuscaCapa": "Pokemon_XD:_Gale_of_Darkness",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T03:57:43Z",
    "stars": 160,
    "versaoPadrao": "v0.10.1",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "beetlerecomp-pc",
    "nome": "Beetle Adventure Racing! (BeetleRecomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NBEE-USA",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "bryankruman/BeetleRecomp",
    "repoUrl": "https://github.com/bryankruman/BeetleRecomp",
    "descricao": "Port nativo para PC de Beetle Adventure Racing (N64) via recompilação estática (N64Recomp + RT64) com suporte a alta taxa de quadros e controles modernos.",
    "termoBuscaCapa": "Beetle_Adventure_Racing!",
    "capaManual": null,
    "dataAtualizacao": "2026-10-31T19:12:35Z",
    "stars": 12,
    "versaoPadrao": "Continuous",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "shinobi-ps2-recomp-pc",
    "nome": "Shinobi (PS2 Native Port)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20459",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TheRealAfsan/Shinobi-PS2-Recomp",
    "repoUrl": "https://github.com/TheRealAfsan/Shinobi-PS2-Recomp",
    "descricao": "Port nativo para Windows do clássico Shinobi (PS2, USA) com launcher integrado, alta taxa de quadros e controles customizáveis.",
    "termoBuscaCapa": "Shinobi_(2002_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-27T23:34:09Z",
    "stars": 91,
    "versaoPadrao": "v0.8.2",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "super-odyssey-pc-recomp-pc",
    "nome": "Super Mario Odyssey (Super Odyssey Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "0100000000010000",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Simon3Sarkis/super-odyssey-pc-recomp",
    "repoUrl": "https://github.com/Simon3Sarkis/super-odyssey-pc-recomp",
    "descricao": "Port nativo para Windows de Super Mario Odyssey via recompilação estática de instruções ARM64. Requer dump do jogo original.",
    "termoBuscaCapa": "Super_Mario_Odyssey",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T08:05:37Z",
    "stars": 1078,
    "versaoPadrao": "v1.9.0",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "spaceanimalsrecomp-pc",
    "nome": "Star Fox 64 (SpaceAnimals Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "Switch-STARFOX64",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SerenityG4K/SpaceAnimalsRecomp",
    "repoUrl": "https://github.com/SerenityG4K/SpaceAnimalsRecomp",
    "descricao": "Recompilação estática de Star Fox 64 em aplicativo nativo para Windows executando diretamente na CPU com alta definição.",
    "termoBuscaCapa": "Star_Fox_64",
    "capaManual": null,
    "dataAtualizacao": "2026-12-27T23:58:58Z",
    "stars": 444,
    "versaoPadrao": "v1.3.3",
    "tags": [
      "Switch",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "infamous2-port-pc",
    "nome": "inFAMOUS 2 (SamiEnazi Port)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCES-01229",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SamiEnazi/infamous2-port",
    "repoUrl": "https://github.com/SamiEnazi/infamous2-port",
    "descricao": "Port nativo de inFAMOUS 2 (PS3) para Windows e Linux compilado na máquina do usuário via recompilação estática e renderizador Vulkan.",
    "termoBuscaCapa": "Infamous_2",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T04:49:45Z",
    "stars": 517,
    "versaoPadrao": "v0.7.8",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "infamous2-recomp-pc",
    "nome": "inFAMOUS 2 (bhuiyah Recomp)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCUS-98125",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "bhuiyah/infamous2-recomp",
    "repoUrl": "https://github.com/bhuiyah/infamous2-recomp",
    "descricao": "inFAMOUS 2 (PS3) recompilado estaticamente para PC nativo Windows com launcher próprio e suporte a alta resolução.",
    "termoBuscaCapa": "Infamous_2",
    "capaManual": null,
    "dataAtualizacao": "2026-11-27T18:05:26Z",
    "stars": 103,
    "versaoPadrao": "v0.1.48",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "kigold-recomp-pc",
    "nome": "Killer Instinct Gold (Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NKIE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "geno55/kigold-recomp",
    "repoUrl": "https://github.com/geno55/kigold-recomp",
    "descricao": "Recompilação estática de Killer Instinct Gold (N64) para Windows, construída sobre N64Recomp, N64ModernRuntime e RT64.",
    "termoBuscaCapa": "Killer_Instinct_Gold",
    "capaManual": null,
    "dataAtualizacao": "2026-11-15T18:19:54Z",
    "stars": 54,
    "versaoPadrao": "v0.4.1",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "sanctuaryport-pc",
    "nome": "Diablo III: Reaper of Souls (SanctuaryPort)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00243",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "CaduGimenes/SanctuaryPort",
    "repoUrl": "https://github.com/CaduGimenes/SanctuaryPort",
    "descricao": "Port nativo para PC de Diablo III: Reaper of Souls – Ultimate Evil Edition (PS4) com suporte a co-op local de 4 jogadores e alta resolução.",
    "termoBuscaCapa": "Diablo_III:_Reaper_of_Souls",
    "capaManual": null,
    "dataAtualizacao": "2026-12-09T20:07:17Z",
    "stars": 293,
    "versaoPadrao": "v0.7.9",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "resistance-fall-of-man-recomp-pc",
    "nome": "Resistance: Fall of Man (Recomp)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCUS-98107",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "miroslavdanutalexandru-alt/Resistance-Fall-of-Man-Recomp",
    "repoUrl": "https://github.com/miroslavdanutalexandru-alt/Resistance-Fall-of-Man-Recomp",
    "descricao": "Port nativo de Resistance: Fall of Man (PS3) via recompilação estática com renderizador D3D12, NVIDIA DLSS/DLAA, FSR, 60 FPS e suporte a teclado e mouse.",
    "termoBuscaCapa": "Resistance:_Fall_of_Man",
    "capaManual": null,
    "dataAtualizacao": "2026-12-15T09:22:49Z",
    "stars": 187,
    "versaoPadrao": "v0.4.4-beta",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "ps3nhllegacyrecomp-pc",
    "nome": "NHL Legacy Edition (PS3 Recomp)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLUS-31540",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "csrpfivem/PS3NHLLegacyRecomp",
    "repoUrl": "https://github.com/csrpfivem/PS3NHLLegacyRecomp",
    "descricao": "Port nativo para PC de NHL Legacy Edition via recompilação estática de PlayStation 3 com renderizador moderno.",
    "termoBuscaCapa": "NHL_16",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T22:48:49Z",
    "stars": 28,
    "versaoPadrao": "v1.1.0",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "ascension-r-pc",
    "nome": "God of War: Ascension (Ascension R)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCES-01741",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "rigaz29/Ascension-R",
    "repoUrl": "https://github.com/rigaz29/Ascension-R",
    "descricao": "Port nativo para Windows de God of War: Ascension (PS3) via recompilação estática baseada em ps3recomp.",
    "termoBuscaCapa": "God_of_War:_Ascension",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T05:18:16Z",
    "stars": 300,
    "versaoPadrao": "v0.7.6",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "karpur-pc",
    "nome": "Pokémon Scarlet and Violet (KarPur Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "0100A3D008C5C000",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Grunttanamo/KarPur",
    "repoUrl": "https://github.com/Grunttanamo/KarPur",
    "descricao": "Port nativo para Windows de Pokémon Scarlet e Violet (Switch) via recompilação estática, baseado em LAS Recomp e TotK Recomp.",
    "termoBuscaCapa": "Pokemon_Scarlet_and_Violet",
    "capaManual": null,
    "dataAtualizacao": "2026-12-04T22:16:53Z",
    "stars": 125,
    "versaoPadrao": "v0.4.6.10",
    "tags": [
      "Switch",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "mariotennisrecomp-pc",
    "nome": "Mario Tennis (N64 Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NNME-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Ieatzcrayonz/MarioTennisRecomp",
    "repoUrl": "https://github.com/Ieatzcrayonz/MarioTennisRecomp",
    "descricao": "Port nativo para PC de Mario Tennis (N64) utilizando N64Recomp e RT64 com taxas de quadros fluidas e resolução ultrawide.",
    "termoBuscaCapa": "Mario_Tennis_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-21T17:49:30Z",
    "stars": 24,
    "versaoPadrao": "v0.3.2",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "the-last-guardian-definitive-pc",
    "nome": "The Last Guardian (Definitive PC Port)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA03627",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "tabnul/the-last-guardian-definitive",
    "repoUrl": "https://github.com/tabnul/the-last-guardian-definitive",
    "descricao": "Port nativo para PC de The Last Guardian (PS4) com upscaling DLSS e FSR, DLAA, Framegen, texturas em alta resolução e taxa de quadros desbloqueada.",
    "termoBuscaCapa": "The_Last_Guardian",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T08:37:48Z",
    "stars": 168,
    "versaoPadrao": "v0.99.6-release",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "ng2recomp-pc",
    "nome": "Ninja Gaiden II (NG2 Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "544307D5",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "gamboozino/ng2recomp",
    "repoUrl": "https://github.com/gamboozino/ng2recomp",
    "descricao": "Ninja Gaiden II (Xbox 360) recompilado estaticamente para builds nativas de Linux e Windows, com renderizador Vulkan a 60 FPS cravados e escala até 8x.",
    "termoBuscaCapa": "Ninja_Gaiden_II",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T15:24:45Z",
    "stars": 450,
    "versaoPadrao": "v0.9.17",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "recompia-pc",
    "nome": "Pokémon Pokopia (Recompia PC)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "Switch-POKOPIA",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Dittobyte/Recompia",
    "repoUrl": "https://github.com/Dittobyte/Recompia",
    "descricao": "Pokémon Pokopia recompilado para rodar nativamente no Windows com suporte a multiplayer, modding e aprimoramentos visuais.",
    "termoBuscaCapa": "Pokémon_Pokopia",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T09:35:59Z",
    "stars": 1428,
    "versaoPadrao": "v0.28.11",
    "tags": [
      "Switch",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "racing-8-dx-recomp-pc",
    "nome": "Mario Kart 8 Deluxe (Racing 8 DX Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "0100152000022000",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "galarianpikachu2021-hue/Racing-8-DX-Recomp",
    "repoUrl": "https://github.com/galarianpikachu2021-hue/Racing-8-DX-Recomp",
    "descricao": "Mario Kart 8 Deluxe recompilado para rodar nativamente no PC com Vulkan, FSR 3.1, frame generation, saída 4K e HDR10.",
    "termoBuscaCapa": "Mario_Kart_8_Deluxe",
    "capaManual": null,
    "dataAtualizacao": "2026-12-24T23:48:40Z",
    "stars": 175,
    "versaoPadrao": "v0.2.9",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "13-sentinels-aegis-rim-pc-pc",
    "nome": "13 Sentinels: Aegis Rim (Native PC Port)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA19610",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "saulob/13-sentinels-aegis-rim-pc",
    "repoUrl": "https://github.com/saulob/13-sentinels-aegis-rim-pc",
    "descricao": "Port nativo para PC de 13 Sentinels: Aegis Rim para Windows e Linux, com instalação direta de PKG do PS4, launcher TRG e opções modernas de vídeo.",
    "termoBuscaCapa": "13_Sentinels:_Aegis_Rim",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T18:23:34Z",
    "stars": 194,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "gow-ascension-pc-pc",
    "nome": "God of War: Ascension (otavix010 Port)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCUS-98232",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "otavix010/gow-ascension-pc",
    "repoUrl": "https://github.com/otavix010/gow-ascension-pc",
    "descricao": "Port nativo de God of War: Ascension via recompilação estática direta para PC Windows.",
    "termoBuscaCapa": "God_of_War:_Ascension",
    "capaManual": null,
    "dataAtualizacao": "2026-11-25T02:58:30Z",
    "stars": 129,
    "versaoPadrao": "v2026.11.25",
    "tags": [
      "PS3",
      "AutoDiscover",
      "C"
    ]
  },
  {
    "id": "project-vekta-pc",
    "nome": "Killzone HD (Project Vekta)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "NPUA-80678",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "gustavomorinaga/project-vekta",
    "repoUrl": "https://github.com/gustavomorinaga/project-vekta",
    "descricao": "Port nativo e recompilação estática não oficial de Killzone HD para PC moderno com suporte a controles atuais e taxa de quadros alta.",
    "termoBuscaCapa": "Killzone_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T18:38:33Z",
    "stars": 214,
    "versaoPadrao": "v0.9.0",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "rock-and-roll-racing-pc",
    "nome": "Rock n' Roll Racing",
    "console": "Retro",
    "consoleNome": "Super Nintendo / Retro",
    "codigoJogo": "SNS-RR-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Cris9870/rock-and-roll-racing-pc",
    "repoUrl": "https://github.com/Cris9870/rock-and-roll-racing-pc",
    "descricao": "Port nativo de Rock n' Roll Racing (SNES) para Windows com suporte a telas panorâmicas 16:9 e 21:9 ultrawide, resolução 4K, 144 Hz, shaders, save states e controles de Xbox.",
    "termoBuscaCapa": "Rock n' Roll Racing",
    "capaManual": null,
    "dataAtualizacao": "2026-11-07T10:28:36Z",
    "stars": 7,
    "versaoPadrao": "v1.0.4",
    "tags": [
      "Retro",
      "SNES",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "007frwl-xberecomp-pc",
    "nome": "007: From Russia With Love (FRWL Recomp)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4541007E",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TGP482/007FRWL-XBERecomp",
    "repoUrl": "https://github.com/TGP482/007FRWL-XBERecomp",
    "descricao": "Port nativo não oficial para PC de James Bond 007: From Russia With Love do Xbox original via recompilação estática do executável XBE com alta taxa de quadros e controles modernos.",
    "termoBuscaCapa": "From_Russia_with_Love_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-08T03:47:40Z",
    "stars": 223,
    "versaoPadrao": "V2",
    "tags": [
      "XBOX",
      "Recompilação",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "spiderman-2002-pc-pc",
    "nome": "Spider-Man (2002 Recomp)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "41560002",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "xdivorex-gif/spiderman-2002-pc",
    "repoUrl": "https://github.com/xdivorex-gif/spiderman-2002-pc",
    "descricao": "Port nativo para PC do clássico Spider-Man (2002) do Xbox original via recompilação estática com suporte a altas taxas de quadros e controles modernos.",
    "termoBuscaCapa": "Spider-Man_(2002_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-05T01:16:10Z",
    "stars": 42,
    "versaoPadrao": "v0.1.2",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "srw64-recomp-pc",
    "nome": "Super Robot Wars 64 (SRW64 Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NS6J",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "dyzz/srw64-recomp",
    "repoUrl": "https://github.com/dyzz/srw64-recomp",
    "descricao": "Port nativo para PC de Super Robot Wars 64 desenvolvido através da infraestrutura de recompilação estática N64Recomp.",
    "termoBuscaCapa": "Super_Robot_Wars_64",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T14:40:32Z",
    "stars": 63,
    "versaoPadrao": "scramble-gather-cards-1",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "tmnt-turtles-in-time-reshelled-recompiled-pc",
    "nome": "TMNT: Turtles in Time Re-Shelled",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "5841094D",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "saulob/tmnt-turtles-in-time-reshelled-recompiled",
    "repoUrl": "https://github.com/saulob/tmnt-turtles-in-time-reshelled-recompiled",
    "descricao": "Recompilação estática do remake TMNT: Turtles in Time Re-Shelled do Xbox 360 (XBLA) para execução nativa no PC com renderização moderna.",
    "termoBuscaCapa": "Teenage_Mutant_Ninja_Turtles:_Turtles_in_Time_Re-Shelled",
    "capaManual": null,
    "dataAtualizacao": "2026-11-11T14:26:08Z",
    "stars": 68,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "worlddriverchampionship-recomp-pc",
    "nome": "World Driver Championship (WDC Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NWDE",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "alondero/worlddriverchampionship-recomp",
    "repoUrl": "https://github.com/alondero/worlddriverchampionship-recomp",
    "descricao": "Port nativo de World Driver Championship para PC via N64Recomp com suporte a telas panorâmicas 16:9 e alta fidelidade gráfica.",
    "termoBuscaCapa": "World_Driver_Championship",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T23:06:27Z",
    "stars": 18,
    "versaoPadrao": "v1.0.0",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "sonic06-recomp-pc",
    "nome": "Sonic the Hedgehog (2006 Recomp)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLUS-30008",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "DrummingBird1/sonic06-recomp",
    "repoUrl": "https://github.com/DrummingBird1/sonic06-recomp",
    "descricao": "Projeto experimental de recompilação estática do controverso clássico Sonic the Hedgehog (2006) de PlayStation 3 para execução nativa no PC a 60 FPS.",
    "termoBuscaCapa": "Sonic_the_Hedgehog_(2006_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-27T20:33:45Z",
    "stars": 29,
    "versaoPadrao": "v0.4.0",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C#"
    ]
  },
  {
    "id": "lichii-pc",
    "nome": "Lichii (Switch 2 Runtime)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "SWITCH2-LICHII",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "zortos293/Lichii",
    "repoUrl": "https://github.com/zortos293/Lichii",
    "descricao": "Camada de compatibilidade e ambiente de execução experimental de Switch 2 para sistemas x86-64 modernos.",
    "termoBuscaCapa": "Nintendo_Switch",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T01:01:23Z",
    "stars": 11209,
    "versaoPadrao": "nightly",
    "tags": [
      "Switch",
      "AutoDiscover",
      "C++",
      "Port Nativo"
    ]
  },
  {
    "id": "lichii-sharkiix-version-pc",
    "nome": "Lichii (Sharkiix Version)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "SWITCH2-LICHII-SHAR",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Shakoquo/Lichii-sharkiix-version",
    "repoUrl": "https://github.com/Shakoquo/Lichii-sharkiix-version",
    "descricao": "Bifurcação do ambiente de execução experimental Lichii mantido por Sharkiix com melhorias no subsistema gráfico.",
    "termoBuscaCapa": "Nintendo_Switch",
    "capaManual": null,
    "dataAtualizacao": "2026-11-07T02:43:07Z",
    "stars": 87,
    "versaoPadrao": "sharkiix-v3.1.1",
    "tags": [
      "Switch",
      "AutoDiscover",
      "C++",
      "Port Nativo"
    ]
  },
  {
    "id": "swsh-recomp-pc",
    "nome": "Pokémon Sword and Shield (SwSh Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "0100ABF008968000",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "raulzrrs/swsh-recomp",
    "repoUrl": "https://github.com/raulzrrs/swsh-recomp",
    "descricao": "Recompilação estática de Pokémon Sword and Shield para PC com resolução 4K, suporte a 60 FPS e carregamento quase instantâneo.",
    "termoBuscaCapa": "Pokémon Sword and Shield",
    "capaManual": null,
    "dataAtualizacao": "2026-11-21T19:28:51Z",
    "stars": 97,
    "versaoPadrao": "v0.3.3",
    "tags": [
      "Switch",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "switch2-recomp-pc",
    "nome": "Switch 2 Recomp Framework",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "SWITCH2-RECOMP",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "drakolordx7/switch2-recomp",
    "repoUrl": "https://github.com/drakolordx7/switch2-recomp",
    "descricao": "Framework de recompilação estática de código aberto construído para recompilar e executar títulos de Switch e Switch 2 nativamente no PC.",
    "termoBuscaCapa": "Nintendo_Switch",
    "capaManual": null,
    "dataAtualizacao": "2026-11-04T20:05:33Z",
    "stars": 540,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "Switch",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "tsukire-pc-port-pc",
    "nome": "Tsukihime -A piece of blue glass moon- (Tsukire)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "010065001306C000",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Broomstick-Girl-Magical-Amber/tsukire-pc-port",
    "repoUrl": "https://github.com/Broomstick-Girl-Magical-Amber/tsukire-pc-port",
    "descricao": "Port nativo para PC da versão remake de Tsukihime (-A piece of blue glass moon-) com alta taxa de atualização, suporte ultrawide e áudio remasterizado.",
    "termoBuscaCapa": "Tsukihime",
    "capaManual": null,
    "dataAtualizacao": "2026-12-08T04:58:48Z",
    "stars": 45,
    "versaoPadrao": "1.3.0",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "rampage-pc",
    "nome": "Rampage Series (RampageRecomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NRPE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "sp00nznet/Rampage",
    "repoUrl": "https://github.com/sp00nznet/Rampage",
    "descricao": "Ports nativos para Windows de Rampage World Tour e Rampage 2: Universal Tour do Nintendo 64 via N64Recomp com controles modernos e tela widescreen.",
    "termoBuscaCapa": "Rampage_World_Tour",
    "capaManual": null,
    "dataAtualizacao": "2026-10-26T10:35:56Z",
    "stars": 18,
    "versaoPadrao": "v0.3.0",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "astralchain-pc-pc",
    "nome": "Astral Chain (PC Native Port)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "01007300020FA000",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Puddz/AstralChain-PC",
    "repoUrl": "https://github.com/Puddz/AstralChain-PC",
    "descricao": "Port nativo não oficial para PC do aclamado jogo de ação Astral Chain via recompilação estática com suporte a 60 FPS, resolução ultrawide e opções gráficas avançadas.",
    "termoBuscaCapa": "Astral_Chain",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T07:41:13Z",
    "stars": 130,
    "versaoPadrao": "2026-12-30",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "stuntman-pc-pc",
    "nome": "Stuntman (PS2 Native PC Port)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20359",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "LAB0ULANGE/stuntman-pc",
    "repoUrl": "https://github.com/LAB0ULANGE/stuntman-pc",
    "descricao": "Port nativo de Stuntman (PlayStation 2) para PC desenvolvido a partir do código descompilado MIPS com suporte a resoluções modernas e controles analógicos.",
    "termoBuscaCapa": "Stuntman_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-07T21:55:51Z",
    "stars": 38,
    "versaoPadrao": "v0.2.0-alpha",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "mh4-ultimate-dc-pc",
    "nome": "Monster Hunter 4 Ultimate (MH4UltimateDC)",
    "console": "3DS",
    "consoleNome": "Nintendo 3DS",
    "codigoJogo": "CTR-P-BFGE",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "CompaLarios18/MH4UltimateDC",
    "repoUrl": "https://github.com/CompaLarios18/MH4UltimateDC",
    "descricao": "Decompilação e recompilação nativa de Monster Hunter 4 Ultimate (Nintendo 3DS) para PC com suporte a altas resoluções, controles customizáveis e taxa de quadros desbloqueada.",
    "termoBuscaCapa": "Monster_Hunter_4",
    "capaManual": null,
    "dataAtualizacao": "2026-11-04T14:10:39Z",
    "stars": 179,
    "versaoPadrao": "v0.1.7",
    "tags": [
      "3DS",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "fci-recomp-pc",
    "nome": "Far Cry Instincts (FCI Recomp)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "5553001C",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "VinceIP/fci-recomp",
    "repoUrl": "https://github.com/VinceIP/fci-recomp",
    "descricao": "Port nativo de Far Cry Instincts (Xbox original) para PC via recompilação estática com suporte a 60 FPS, widescreen nativo e mira por teclado e mouse.",
    "termoBuscaCapa": "Far_Cry_Instincts",
    "capaManual": null,
    "dataAtualizacao": "2026-12-04T03:37:05Z",
    "stars": 99,
    "versaoPadrao": "v0.4.0",
    "tags": [
      "XBOX",
      "Recompilação",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "prj-gd-engine-pc",
    "nome": "Guitar Dream Engine (Guitar Hero Series)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21224",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mbracali/prj-gd-engine",
    "repoUrl": "https://github.com/mbracali/prj-gd-engine",
    "descricao": "Motor e inicializador de código aberto que recria e executa nativamente no Windows jogos clássicos da franquia Guitar Hero e Rock Band com suporte a guitarras USB e baixa latência.",
    "termoBuscaCapa": "Guitar_Hero_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T23:05:11Z",
    "stars": 135,
    "versaoPadrao": "gdul/v1.1.21",
    "tags": [
      "PS2",
      "Motor Nativo",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "007eon-recomp-pc",
    "nome": "007: Everything or Nothing (EON Recomp)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4541005E",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "hk21x/007eon-recomp",
    "repoUrl": "https://github.com/hk21x/007eon-recomp",
    "descricao": "Port nativo de James Bond 007: Everything or Nothing (Xbox original) para PC x86-64 via recompilação estática com suporte a altas resoluções, controles modernos e 60 FPS.",
    "termoBuscaCapa": "James_Bond_007:_Everything_or_Nothing",
    "capaManual": null,
    "dataAtualizacao": "2026-11-15T09:17:11Z",
    "stars": 126,
    "versaoPadrao": "v1.3.2",
    "tags": [
      "XBOX",
      "Recompilação",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "rush2049-recomp-pc",
    "nome": "San Francisco Rush 2049 (Rush 2049 Recomp)",
    "console": "Dreamcast",
    "consoleNome": "Sega Dreamcast",
    "codigoJogo": "T-9711N",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Cris9870/rush2049-recomp",
    "repoUrl": "https://github.com/Cris9870/rush2049-recomp",
    "descricao": "Versão nativa de San Francisco Rush 2049 (Sega Dreamcast) para PC Windows e Android via recompilação estática do código SH-4 para C++, com suporte a 16:9 widescreen e controles modernos.",
    "termoBuscaCapa": "San_Francisco_Rush_2049",
    "capaManual": null,
    "dataAtualizacao": "2026-11-03T21:10:05Z",
    "stars": 6,
    "versaoPadrao": "v1.0",
    "tags": [
      "Dreamcast",
      "Recompilação",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "battle-for-naboo-pc",
    "nome": "Star Wars Episode I: Battle for Naboo",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NNBE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Cris9870/battle-for-naboo-pc",
    "repoUrl": "https://github.com/Cris9870/battle-for-naboo-pc",
    "descricao": "Port modernizado de Star Wars Episode I: Battle for Naboo para Windows 10 e 11 com suporte a telas panorâmicas 16:9, alta taxa de quadros e compatibilidade total com controles Xbox.",
    "termoBuscaCapa": "Star_Wars_Episode_I:_Battle_for_Naboo",
    "capaManual": null,
    "dataAtualizacao": "2026-11-04T18:16:58Z",
    "stars": 1,
    "versaoPadrao": "v1.2",
    "tags": [
      "N64",
      "PC",
      "Modernizado",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "p3fes-decompilation-pc",
    "nome": "Persona 3 FES",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21621",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "C-GBL/P3FES-Decompilation",
    "repoUrl": "https://github.com/C-GBL/P3FES-Decompilation",
    "descricao": "Port nativo de Persona 3 FES para Windows reescrito a partir do código-fonte com alta taxa de quadros e suporte a resoluções modernas. Requer dump do jogo original.",
    "termoBuscaCapa": "Persona_3",
    "capaManual": null,
    "dataAtualizacao": "2026-10-30T13:03:21Z",
    "stars": 50,
    "versaoPadrao": "recompiled",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "tlou-remastered-pc-pc",
    "nome": "The Last of Us Remastered",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00552",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "ravencaio/tlou-remastered-pc",
    "repoUrl": "https://github.com/ravencaio/tlou-remastered-pc",
    "descricao": "Port nativo para PC de The Last of Us Remastered (PS4, CUSA00552) executando código x86-64 com bibliotecas de sistema reimplementadas e renderizador Vulkan via shadPS4.",
    "termoBuscaCapa": "The_Last_of_Us_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-25T15:44:23Z",
    "stars": 475,
    "versaoPadrao": "v0.7.0",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "gow-native-pc-pc",
    "nome": "God of War",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97399",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Vnnc1/gow-native-pc",
    "repoUrl": "https://github.com/Vnnc1/gow-native-pc",
    "descricao": "Port nativo para PC de God of War (PS2) via recompilação estática do código MIPS R5900 para C++ com PS2Recomp, launcher integrado, suporte a mods e 60 FPS estáveis.",
    "termoBuscaCapa": "God_of_War_(2005_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-14T04:01:30Z",
    "stars": 314,
    "versaoPadrao": "v0.6.1",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "live-and-recompiled-pc",
    "nome": "Conker: Live & Reloaded",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "MS-05202",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "giacomozama/live-and-recompiled",
    "repoUrl": "https://github.com/giacomozama/live-and-recompiled",
    "descricao": "Port nativo não oficial para PC do clássico Conker: Live & Reloaded do Xbox original via recompilação estática com suporte a widescreen e controles modernos.",
    "termoBuscaCapa": "Conker:_Live_&_Reloaded",
    "capaManual": null,
    "dataAtualizacao": "2026-12-21T01:37:48Z",
    "stars": 92,
    "versaoPadrao": "v8.0.1",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "nativ-pc",
    "nome": "Nativ (PS Vita Recomp Engine)",
    "console": "Retro",
    "consoleNome": "PlayStation Vita",
    "codigoJogo": "VITA-NATIV",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "TheLostPantheon/nativ",
    "repoUrl": "https://github.com/TheLostPantheon/nativ",
    "descricao": "Framework de recompilação estática de jogos de PS Vita em programas nativos para PC x86-64 sem emulação pesada. Requer dump e firmware próprios.",
    "termoBuscaCapa": "PlayStation_Vita",
    "capaManual": null,
    "dataAtualizacao": "2026-11-25T05:21:51Z",
    "stars": 364,
    "versaoPadrao": "v0.1.6",
    "tags": [
      "Retro",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "liberty-pro-max-pc",
    "nome": "Grand Theft Auto IV (Liberty Pro Max)",
    "console": "PC",
    "consoleNome": "PC / Mac",
    "codigoJogo": "PC-GTAIV-LPM",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Awis13/liberty-pro-max",
    "repoUrl": "https://github.com/Awis13/liberty-pro-max",
    "descricao": "Recompilação estática de GTA IV (PC v1.0.8.0) para Apple Silicon Macs e plataformas modernas com renderizador Metal nativo, TAA, Game Mode e correções FusionFix.",
    "termoBuscaCapa": "Grand_Theft_Auto_IV",
    "capaManual": null,
    "dataAtualizacao": "2026-12-21T16:05:10Z",
    "stars": 446,
    "versaoPadrao": "v0.7.1-beta",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "pe2-pc-port-pc",
    "nome": "Parasite Eve II",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-01042",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "Snaity-CORE/pe2-pc-port",
    "repoUrl": "https://github.com/Snaity-CORE/pe2-pc-port",
    "descricao": "Port nativo de Parasite Eve II para PC escrito em Rust e C++ com carregamentos instantâneos, suporte a controles modernos e renderização em alta fidelidade.",
    "termoBuscaCapa": "Parasite_Eve_II",
    "capaManual": null,
    "dataAtualizacao": "2026-10-26T01:41:11Z",
    "stars": 133,
    "versaoPadrao": "nightly",
    "tags": [
      "PS1",
      "AutoDiscover",
      "Binário Disponível",
      "Rust"
    ]
  },
  {
    "id": "tsukihime-native-pc-port-pc",
    "nome": "Tsukihime (Native PC Port)",
    "console": "PC",
    "consoleNome": "PC / Remakes",
    "codigoJogo": "PC-TSUKIHIME",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Take00C/Tsukihime-Native-PC-Port",
    "repoUrl": "https://github.com/Take00C/Tsukihime-Native-PC-Port",
    "descricao": "Port nativo para PC da consagrada visual novel Tsukihime com interface adaptada, suporte a telas modernas e áudio remasterizado.",
    "termoBuscaCapa": "Tsukihime",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T14:49:41Z",
    "stars": 103,
    "versaoPadrao": "v0.1.14",
    "tags": [
      "PC",
      "AutoDiscover",
      "Binário Disponível",
      "C#"
    ]
  },
  {
    "id": "splatpc-splatoon-native-pc-port-pc",
    "nome": "Splatoon (SplatPC)",
    "console": "WIIU",
    "consoleNome": "Wii U",
    "codigoJogo": "WUP-P-AMSE",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "PC-PORTERS/SplatPC-Splatoon-Native-PC-Port",
    "repoUrl": "https://github.com/PC-PORTERS/SplatPC-Splatoon-Native-PC-Port",
    "descricao": "Port nativo em estágio inicial de desenvolvimento de Splatoon (Wii U) para PC através de recompilação e engenharia reversa com mira por mouse e teclado.",
    "termoBuscaCapa": "Splatoon_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T11:15:40Z",
    "stars": 185,
    "versaoPadrao": "v2.0.2",
    "tags": [
      "GC_WII",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "moh-europeanassault-pc-port-pc",
    "nome": "Medal of Honor: European Assault",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "XBOX-MOHEA",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "boodyandmustafa-create/MOH-EuropeanAssault-PC-Port",
    "repoUrl": "https://github.com/boodyandmustafa-create/MOH-EuropeanAssault-PC-Port",
    "descricao": "Port nativo experimental de Medal of Honor: European Assault do Xbox original para PC via recompilação estática com suporte a 60 FPS e controles modernos.",
    "termoBuscaCapa": "Medal_of_Honor:_European_Assault",
    "capaManual": null,
    "dataAtualizacao": "2026-12-24T01:46:16Z",
    "stars": 58,
    "versaoPadrao": "v0.9.4-beta",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível"
    ]
  },
  {
    "id": "pommy-recomp-pc",
    "nome": "Bomberman 64: The Second Attack! (Pommy Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NB6E",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "bdragoncore/pommy-recomp",
    "repoUrl": "https://github.com/bdragoncore/pommy-recomp",
    "descricao": "Port nativo para PC de Bomberman 64: The Second Attack! via N64Recomp com suporte a widescreen 16:9, alta taxa de quadros e controles customizáveis.",
    "termoBuscaCapa": "Bomberman_64:_The_Second_Attack!",
    "capaManual": null,
    "dataAtualizacao": "2026-10-26T18:02:48Z",
    "stars": 18,
    "versaoPadrao": "v1.0.0",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "pgr4-regpu-pc",
    "nome": "Project Gotham Racing 4 (PGR4 ReGPU)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "4D5307F5",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "zer0ducksgiven/PGR4-ReGPU",
    "repoUrl": "https://github.com/zer0ducksgiven/PGR4-ReGPU",
    "descricao": "Port nativo de Project Gotham Racing 4 (Xbox 360) para PC via recompilação estática ReXGlue acoplada à camada de tradução gráfica ReGPU.",
    "termoBuscaCapa": "Project_Gotham_Racing_4",
    "capaManual": null,
    "dataAtualizacao": "2026-12-13T01:39:23Z",
    "stars": 123,
    "versaoPadrao": "v0.5.5",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "tmb_recomp-pc",
    "nome": "Twisted Metal: Black",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97101",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TheBozos/TMB_Recomp",
    "repoUrl": "https://github.com/TheBozos/TMB_Recomp",
    "descricao": "Port nativo de Twisted Metal: Black (PS2) para PC x86-64 com altas taxas de quadros, suporte a widescreen, controles modernos e física automotiva preservada.",
    "termoBuscaCapa": "Twisted_Metal:_Black",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T01:54:29Z",
    "stars": 60,
    "versaoPadrao": "v0.14.0",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "gtav-recomp-pc",
    "nome": "Grand Theft Auto V (GTAV Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "545408A7",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "andrewnakas/gtav-recomp",
    "repoUrl": "https://github.com/andrewnakas/gtav-recomp",
    "descricao": "Projeto experimental de recompilação estática do binário XEX de GTA V (Xbox 360, TU27) para código nativo x86-64 no PC utilizando ReXGlue.",
    "termoBuscaCapa": "Grand_Theft_Auto_V",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T18:51:21Z",
    "stars": 517,
    "versaoPadrao": "v0.6.2",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "matterfall-pc-port-pc",
    "nome": "Matterfall",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA02475",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "bc160201983/Matterfall-PC-port",
    "repoUrl": "https://github.com/bc160201983/Matterfall-PC-port",
    "descricao": "Port nativo para PC do aclamado shooter Matterfall (PS4, CUSA02475) sobre o runtime gow3_pc com launcher integrado e opções gráficas avançadas.",
    "termoBuscaCapa": "Matterfall",
    "capaManual": null,
    "dataAtualizacao": "2026-10-31T08:21:01Z",
    "stars": 23,
    "versaoPadrao": "v1.0.4",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "haze-recomp-pc",
    "nome": "Haze",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLUS-30094",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "zdiemer/haze-recomp",
    "repoUrl": "https://github.com/zdiemer/haze-recomp",
    "descricao": "Port nativo experimental para Windows do FPS Haze de PlayStation 3 utilizando a infraestrutura de recompilação ps3recomp.",
    "termoBuscaCapa": "Haze_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-15T21:22:44Z",
    "stars": 37,
    "versaoPadrao": "v0.1.23",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "brawlrecompiled-pc",
    "nome": "Super Smash Bros. Brawl (BrawlRecompiled)",
    "console": "WII",
    "consoleNome": "Wii",
    "codigoJogo": "RSBE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "josiahg2502-glitch/BrawlRecompiled",
    "repoUrl": "https://github.com/josiahg2502-glitch/BrawlRecompiled",
    "descricao": "Port nativo de Super Smash Bros. Brawl para PC via recompilação estática com resolução 4K, suporte widescreen, controles modernos e compatibilidade com mods do cartão SD do Wii.",
    "termoBuscaCapa": "Super_Smash_Bros._Brawl",
    "capaManual": null,
    "dataAtualizacao": "2026-10-31T07:03:33Z",
    "stars": 263,
    "versaoPadrao": "v0.5.3",
    "tags": [
      "GC_WII",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "ghostrecon2-recomp-pc",
    "nome": "Tom Clancy's Ghost Recon 2",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "XBOX-GR2",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ElKev118/ghostrecon2-recomp",
    "repoUrl": "https://github.com/ElKev118/ghostrecon2-recomp",
    "descricao": "Port nativo para Windows de Tom Clancy's Ghost Recon 2 (Xbox) via recompilação estática com renderizador Vulkan, suporte a até 6x de resolução, SMAA e FSR 1.",
    "termoBuscaCapa": "Tom_Clancy's_Ghost_Recon_2",
    "capaManual": null,
    "dataAtualizacao": "2026-11-02T02:39:54Z",
    "stars": 63,
    "versaoPadrao": "v1.3",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "cogbox-pc",
    "nome": "Gears of War Series (COGBox)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "4D53082D",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "Shagg88/COGBox",
    "repoUrl": "https://github.com/Shagg88/COGBox",
    "descricao": "Projeto unificado de recompilação estática de código aberto construído do zero para executar a série Gears of War do Xbox 360 nativamente no PC.",
    "termoBuscaCapa": "Gears_of_War_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-08T22:40:45Z",
    "stars": 693,
    "versaoPadrao": "0.7.5",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "perfect-dark-xbla-pc-recomp-pc",
    "nome": "Perfect Dark (XBLA Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "584109C2",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "CaiusCodes/Perfect-Dark-XBLA-PC-Recomp",
    "repoUrl": "https://github.com/CaiusCodes/Perfect-Dark-XBLA-PC-Recomp",
    "descricao": "Recompilação estática nativa para Windows do clássico remasterizado Perfect Dark do Xbox 360 / XBLA utilizando ReXGlue com suporte a 60 FPS e controles modernos.",
    "termoBuscaCapa": "Perfect_Dark",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T04:41:41Z",
    "stars": 84,
    "versaoPadrao": "v0.9.4",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "regh2-pc",
    "nome": "Guitar Hero II (reGH2)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "415607E7",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "jillsandwich1998/reGH2",
    "repoUrl": "https://github.com/jillsandwich1998/reGH2",
    "descricao": "Recompilação estática de Guitar Hero II do Xbox 360 para PC com baixa latência de entrada, suporte a guitarras USB e altas taxas de atualização.",
    "termoBuscaCapa": "Guitar_Hero_II",
    "capaManual": null,
    "dataAtualizacao": "2026-12-07T21:41:45Z",
    "stars": 37,
    "versaoPadrao": "v0.3.0",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "C++"
    ]
  },
  {
    "id": "silly-reencounter-pc",
    "nome": "Serious Sam: Next Encounter (Silly ReEncounter)",
    "console": "GC",
    "consoleNome": "GameCube",
    "codigoJogo": "GSEE5D",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "takoshero96/Silly-ReEncounter",
    "repoUrl": "https://github.com/takoshero96/Silly-ReEncounter",
    "descricao": "Port nativo não oficial para PC de Serious Sam: Next Encounter (GameCube, 2004) via recompilação do código original para x86-64 com mira suave por mouse e 60 FPS.",
    "termoBuscaCapa": "Serious_Sam:_Next_Encounter",
    "capaManual": null,
    "dataAtualizacao": "2026-10-05T12:37:04Z",
    "stars": 33,
    "versaoPadrao": "update",
    "tags": [
      "GC_WII",
      "AutoDiscover"
    ]
  },
  {
    "id": "gauntlet-dark-legacy-pc-port-pc",
    "nome": "Gauntlet: Dark Legacy",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20036",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "sabishii-bit/Gauntlet-Dark-Legacy-PC-Port",
    "repoUrl": "https://github.com/sabishii-bit/Gauntlet-Dark-Legacy-PC-Port",
    "descricao": "Port nativo de Gauntlet: Dark Legacy para PC com suporte a cooperativo de 4 jogadores, resolução widescreen e compatibilidade com controles modernos.",
    "termoBuscaCapa": "Gauntlet_Dark_Legacy",
    "capaManual": null,
    "dataAtualizacao": "2026-12-24T18:14:13Z",
    "stars": 50,
    "versaoPadrao": "v1.1.3-beta",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "rogue-galaxy-recomp-pc",
    "nome": "Rogue Galaxy",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97490",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "victor-takai/rogue-galaxy-recomp",
    "repoUrl": "https://github.com/victor-takai/rogue-galaxy-recomp",
    "descricao": "Recompilação estática do consagrado RPG Rogue Galaxy (PS2) para executável nativo no PC utilizando o ecossistema PS2Recomp.",
    "termoBuscaCapa": "Rogue_Galaxy",
    "capaManual": null,
    "dataAtualizacao": "2026-12-14T22:02:27Z",
    "stars": 124,
    "versaoPadrao": "v0.4.1",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "odin-sphere-leifthrasir-pc-pc",
    "nome": "Odin Sphere: Leifthrasir",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA05083",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "saulob/odin-sphere-leifthrasir-pc",
    "repoUrl": "https://github.com/saulob/odin-sphere-leifthrasir-pc",
    "descricao": "Port nativo para PC de Odin Sphere: Leifthrasir (PS4, CUSA05083) com instalação direta de PKG, launcher TRG e suporte a altas resoluções a 60 FPS.",
    "termoBuscaCapa": "Odin_Sphere",
    "capaManual": null,
    "dataAtualizacao": "2026-12-23T02:19:05Z",
    "stars": 268,
    "versaoPadrao": "v0.4.0",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "project-helghast-pc",
    "nome": "Killzone 3 (Project Helghast)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCUS-98234",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "undecuple/project-helghast",
    "repoUrl": "https://github.com/undecuple/project-helghast",
    "descricao": "Port nativo não oficial para PC de Killzone 3 via recompilação estática do código Cell/SPU do PS3 para binário nativo com suporte a mouse e teclado.",
    "termoBuscaCapa": "Killzone_3",
    "capaManual": null,
    "dataAtualizacao": "2026-12-15T00:44:45Z",
    "stars": 230,
    "versaoPadrao": "v0.1.13",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "voldorium-pc",
    "nome": "SoulCalibur",
    "console": "DC",
    "consoleNome": "Dreamcast",
    "codigoJogo": "DC-T1401N",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "enrique363/voldorium",
    "repoUrl": "https://github.com/enrique363/voldorium",
    "descricao": "Port nativo de SoulCalibur (Dreamcast) para Windows via recompilação estática: suporte a 16:9 widescreen e versus online com rollback netcode. Requer dump legal do jogo original.",
    "termoBuscaCapa": "Soulcalibur_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T16:59:57Z",
    "stars": 122,
    "versaoPadrao": "v1.2.7",
    "tags": [
      "DC",
      "AutoDiscover",
      "C"
    ]
  },
  {
    "id": "starwars-renegadesquadron-pc-pc",
    "nome": "Star Wars Battlefront: Renegade Squadron",
    "console": "PSP",
    "consoleNome": "PlayStation Portable",
    "codigoJogo": "ULUS-10292",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "GTTeancum/StarWars-RenegadeSquadron-PC",
    "repoUrl": "https://github.com/GTTeancum/StarWars-RenegadeSquadron-PC",
    "descricao": "Port nativo para Windows de Star Wars Battlefront: Renegade Squadron (PSP) via recompilação estática com suporte a controles modernos e 60 FPS.",
    "termoBuscaCapa": "Star_Wars_Battlefront:_Renegade_Squadron",
    "capaManual": null,
    "dataAtualizacao": "2026-11-26T01:33:18Z",
    "stars": 42,
    "versaoPadrao": "v0.9.2",
    "tags": [
      "PSP",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "cosmic-recompi-pc",
    "nome": "Ben 10 Ultimate Alien: Cosmic Destruction",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-COSMICRECO",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ExtremestoneGG/Cosmic-Recompi",
    "repoUrl": "https://github.com/ExtremestoneGG/Cosmic-Recompi",
    "descricao": "Port nativo experimental para Windows de Ben 10 Ultimate Alien: Cosmic Destruction (Xbox 360) utilizando ReXGlue. Requer cópia original do jogo.",
    "termoBuscaCapa": "Ben_10_Ultimate_Alien:_Cosmic_Destruction",
    "capaManual": null,
    "dataAtualizacao": "2026-10-30T10:29:02Z",
    "stars": 32,
    "versaoPadrao": "v0.4.0-alpha.4-gpu-test.5",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "mhgurecomp-pc",
    "nome": "Monster Hunter Generations Ultimate (MHGU Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "0100770008DD8000",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "morerokk/MHGURecomp",
    "repoUrl": "https://github.com/morerokk/MHGURecomp",
    "descricao": "Port nativo de Monster Hunter Generations Ultimate para PC via recompilação estática com suporte a 60+ FPS e resoluções modernas. Requer os arquivos do jogo original para execução.",
    "termoBuscaCapa": "Monster_Hunter_Generations",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T01:07:30Z",
    "stars": 1055,
    "versaoPadrao": "0.25.6",
    "tags": [
      "Switch",
      "Recompilação",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "gow-psp-recomp-pc",
    "nome": "God of War: Chains of Olympus & Ghost of Sparta",
    "console": "PSP",
    "consoleNome": "PlayStation Portable",
    "codigoJogo": "UCUS-98653",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "DrummingBird1/gow-psp-recomp",
    "repoUrl": "https://github.com/DrummingBird1/gow-psp-recomp",
    "descricao": "Ports nativos para PC de God of War: Chains of Olympus e Ghost of Sparta via recompilação estática dos títulos originais de PSP. Requer os arquivos do disco do jogo.",
    "termoBuscaCapa": "God_of_War:_Chains_of_Olympus",
    "capaManual": null,
    "dataAtualizacao": "2026-12-13T13:26:13Z",
    "stars": 256,
    "versaoPadrao": "v1.7.0",
    "tags": [
      "PSP",
      "Recompilação",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "ultratears-pc",
    "nome": "The Legend of Zelda: Tears of the Kingdom (Ultratears)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "0100F2C0115B6000",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "kuraeow/ultratears",
    "repoUrl": "https://github.com/kuraeow/ultratears",
    "descricao": "Port nativo não-oficial para Windows de The Legend of Zelda: Tears of the Kingdom (v1.4.3) via recompilação estática. Compilado localmente a partir do dump do usuário.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_Tears_of_the_Kingdom",
    "capaManual": null,
    "dataAtualizacao": "2026-11-11T22:52:05Z",
    "stars": 1020,
    "versaoPadrao": "v0.4.0",
    "tags": [
      "Switch",
      "Recompilação",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "roll-away-psx-pc-recomp-pc",
    "nome": "Roll Away (Kula World)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00724",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Bitsandbreakpoints/roll-away-psx-pc-recomp",
    "repoUrl": "https://github.com/Bitsandbreakpoints/roll-away-psx-pc-recomp",
    "descricao": "Port nativo para Windows do clássico jogo de quebra-cabeça e plataforma Roll Away (conhecido na Europa como Kula World) do PlayStation 1. Requer disco do jogo original.",
    "termoBuscaCapa": "Kula_World",
    "capaManual": null,
    "dataAtualizacao": "2026-11-09T17:18:47Z",
    "stars": 20,
    "versaoPadrao": "v2.8.0",
    "tags": [
      "PS1",
      "Recompilação",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "doa2u-re-pc",
    "nome": "Dead or Alive 2 Ultimate",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "54430005",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "NoRain211/doa2u-re",
    "repoUrl": "https://github.com/NoRain211/doa2u-re",
    "descricao": "Port nativo para Windows de Dead or Alive 2 Ultimate do Xbox clássico, desenvolvido via recompilação estática com runtime manual. Requer cópia original do jogo.",
    "termoBuscaCapa": "Dead_or_Alive_2",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T05:59:06Z",
    "stars": 165,
    "versaoPadrao": "v0.9.0",
    "tags": [
      "XBOX",
      "Recompilação",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "piratesatworldsendrecomp-pc",
    "nome": "Pirates of the Caribbean: At World's End",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "425607D6",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ElGuslml/PiratesAtWorldsEndRecomp",
    "repoUrl": "https://github.com/ElGuslml/PiratesAtWorldsEndRecomp",
    "descricao": "Port nativo para PC de Piratas do Caribe: No Fim do Mundo (Xbox 360) via recompilação estática. Suporte a 60 FPS, widescreen, DLAA, conquistas e instalador integrado a partir da ISO original.",
    "termoBuscaCapa": "Pirates_of_the_Caribbean:_At_World's_End_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-10T09:33:59Z",
    "stars": 47,
    "versaoPadrao": "v0.4.0",
    "tags": [
      "XBOX360",
      "Recompilação",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "wario-land-shake-it-native-pc-pc",
    "nome": "Wario Land: Shake It!",
    "console": "WII",
    "consoleNome": "Nintendo Wii",
    "codigoJogo": "RWLE01",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "santiagovalencia109/Wario-Land-Shake-It-Native-PC",
    "repoUrl": "https://github.com/santiagovalencia109/Wario-Land-Shake-It-Native-PC",
    "descricao": "Port nativo para PC de Wario Land: Shake It! (Nintendo Wii), recompilado estaticamente utilizando a infraestrutura WiiCompiled. Requer dump do jogo original.",
    "termoBuscaCapa": "Wario_Land:_Shake_It!",
    "capaManual": null,
    "dataAtualizacao": "2026-11-03T04:54:02Z",
    "stars": 114,
    "versaoPadrao": "v0.3.1",
    "tags": [
      "WII",
      "Recompilação",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "fear360-recomp-pc",
    "nome": "F.E.A.R. / F.E.A.R. Files",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "565507D4",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "Juansolo457/fear360-recomp",
    "repoUrl": "https://github.com/Juansolo457/fear360-recomp",
    "descricao": "Port nativo para PC de F.E.A.R. e da expansão F.E.A.R. Files baseado na versão de Xbox 360 via recompilação estática com suporte a 4K, 120 FPS e suporte pleno a controles. Requer arquivos de disco do jogo.",
    "termoBuscaCapa": "F.E.A.R._(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-06T17:57:52Z",
    "stars": 70,
    "versaoPadrao": "v1.7.0",
    "tags": [
      "XBOX360",
      "Recompilação",
      "C++"
    ]
  },
  {
    "id": "knack-ii-pc-port-pc",
    "nome": "Knack II",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA08014",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Hyant4/Knack-II-pc-port",
    "repoUrl": "https://github.com/Hyant4/Knack-II-pc-port",
    "descricao": "Port nativo experimental para Windows de Knack II (PS4) utilizando renderização Vulkan, inicializador gráfico integrado e suporte a cooperativo local. Requer dump original do PS4.",
    "termoBuscaCapa": "Knack_II",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T04:29:30Z",
    "stars": 85,
    "versaoPadrao": "knack2-Version-0.24.1",
    "tags": [
      "PS4",
      "Recompilação",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "infamous-first-light-pc-pc",
    "nome": "inFAMOUS First Light",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00897",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "VantageEX/infamous-first-light-pc",
    "repoUrl": "https://github.com/VantageEX/infamous-first-light-pc",
    "descricao": "Port nativo não-oficial para PC de inFAMOUS First Light (PS4) com renderização direta no Windows. Requer dump original do jogo do usuário para execução.",
    "termoBuscaCapa": "Infamous_First_Light",
    "capaManual": null,
    "dataAtualizacao": "2026-10-25T20:35:46Z",
    "stars": 183,
    "versaoPadrao": "v0.3.8",
    "tags": [
      "PS4",
      "Recompilação",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "crashott-pc-pc",
    "nome": "Crash of the Titans",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "4541081B",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "VitoMiguelF/crashott-pc",
    "repoUrl": "https://github.com/VitoMiguelF/crashott-pc",
    "descricao": "Crash of the Titans (Xbox 360) recompilado estaticamente para PC com DLSS/FSR, controles de PC, legendas e PT-BR.",
    "termoBuscaCapa": "Crash_of_the_Titans",
    "capaManual": null,
    "dataAtualizacao": "2026-10-31T20:37:46Z",
    "stars": 179,
    "versaoPadrao": "v1.10.1",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "ufc4-pc-port-pc",
    "nome": "EA Sports UFC 4",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA14209",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "schans-arg/UFC4-PC-Port",
    "repoUrl": "https://github.com/schans-arg/UFC4-PC-Port",
    "descricao": "Port nativo experimental de EA Sports UFC 4 (PS4) para PC desenvolvido pela comunidade.",
    "termoBuscaCapa": "EA_Sports_UFC_4",
    "capaManual": null,
    "dataAtualizacao": "2026-10-17T21:39:58Z",
    "stars": 38,
    "versaoPadrao": "ufc4-v0.0.11-preview.1",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "dead-or-alive-xtreme-2-recompilation-pc",
    "nome": "Dead or Alive Xtreme 2",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "544307D3",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "hibikifukui22/Dead-or-Alive-Xtreme-2-Recompilation",
    "repoUrl": "https://github.com/hibikifukui22/Dead-or-Alive-Xtreme-2-Recompilation",
    "descricao": "Port nativo de Dead or Alive Xtreme 2 (Xbox 360) para PC via recompilação estática com RexGlue.",
    "termoBuscaCapa": "Dead_or_Alive_Xtreme_2",
    "capaManual": null,
    "dataAtualizacao": "2026-12-01T18:31:30Z",
    "stars": 113,
    "versaoPadrao": "v1.2.4",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "basara4-native-pc-pc",
    "nome": "Sengoku Basara 4: Sumeragi",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA01159",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "razzconnect/basara4-native-pc",
    "repoUrl": "https://github.com/razzconnect/basara4-native-pc",
    "descricao": "Port nativo e lançador de Sengoku Basara 4 Sumeragi (PS4) para PC com execução direta x86-64 e renderização Vulkan.",
    "termoBuscaCapa": "Sengoku_Basara:_Samurai_Heroes",
    "capaManual": null,
    "dataAtualizacao": "2026-11-21T12:28:01Z",
    "stars": 107,
    "versaoPadrao": "v1.0.9",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "newsuperpaperbros-pc",
    "nome": "Super Paper Mario",
    "console": "WII",
    "consoleNome": "Nintendo Wii",
    "codigoJogo": "R8PE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "josiahg2502-glitch/NewSuperPaperBros",
    "repoUrl": "https://github.com/josiahg2502-glitch/NewSuperPaperBros",
    "descricao": "Port nativo para PC de Super Paper Mario (Wii) via recompilação estática com resolução 4K, 120 FPS, texturas em HD e suporte a controles.",
    "termoBuscaCapa": "Super_Paper_Mario",
    "capaManual": null,
    "dataAtualizacao": "2026-11-01T18:03:49Z",
    "stars": 229,
    "versaoPadrao": "v1.0.8",
    "tags": [
      "WII",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Nintendo"
    ]
  },
  {
    "id": "pandora-tower-pc-pc",
    "nome": "Pandora's Tower",
    "console": "WII",
    "consoleNome": "Nintendo Wii",
    "codigoJogo": "SX4E01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "RecompPort/pandora-tower-pc",
    "repoUrl": "https://github.com/RecompPort/pandora-tower-pc",
    "descricao": "Port nativo para PC de Pandora's Tower (Wii) criado via recompilação estática com wiikit.",
    "termoBuscaCapa": "Pandora's_Tower",
    "capaManual": null,
    "dataAtualizacao": "2026-11-09T22:28:07Z",
    "stars": 80,
    "versaoPadrao": "wii",
    "tags": [
      "WII",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Nintendo"
    ]
  },
  {
    "id": "killzonerecomp-pc",
    "nome": "Killzone",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97402",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "drakolordx7/KillzoneRecomp",
    "repoUrl": "https://github.com/drakolordx7/KillzoneRecomp",
    "descricao": "Port nativo de Killzone (PS2) para PC via recompilação estática com suporte a mouse/teclado, 120+ FPS e renderização em alta resolução.",
    "termoBuscaCapa": "Killzone_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-04T18:57:26Z",
    "stars": 185,
    "versaoPadrao": "v0.1.7-alpha",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "3on3nhl-recomp-pc",
    "nome": "3 on 3 NHL Arcade",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "58410975",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Wndwsqrrl/3on3NHL-recomp",
    "repoUrl": "https://github.com/Wndwsqrrl/3on3NHL-recomp",
    "descricao": "Port nativo de 3 on 3 NHL Arcade (Xbox 360 / XBLA) para PC via recompilação estática.",
    "termoBuscaCapa": "3_on_3_NHL_Arcade",
    "capaManual": null,
    "dataAtualizacao": "2026-11-30T18:40:11Z",
    "stars": 17,
    "versaoPadrao": "v0.1.2",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C#"
    ]
  },
  {
    "id": "wipeout_pc-pc",
    "nome": "WipEout Omega Collection",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA07671",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "AbdelmoumenDeghbouche/wipeout_pc",
    "repoUrl": "https://github.com/AbdelmoumenDeghbouche/wipeout_pc",
    "descricao": "Port nativo de WipEout Omega Collection (PS4) para PC com execução direta x86-64 na CPU e renderização Vulkan via shadPS4.",
    "termoBuscaCapa": "Wipeout_Omega_Collection",
    "capaManual": null,
    "dataAtualizacao": "2026-12-19T01:01:10Z",
    "stars": 489,
    "versaoPadrao": "windows-v0.2.82",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "driveclub-port-pc",
    "nome": "Driveclub",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00093",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "qnfn/Driveclub-Port",
    "repoUrl": "https://github.com/qnfn/Driveclub-Port",
    "descricao": "Port nativo de Driveclub (PS4) para PC com renderização acelerada e execução x86-64.",
    "termoBuscaCapa": "Driveclub",
    "capaManual": null,
    "dataAtualizacao": "2026-11-18T20:21:26Z",
    "stars": 60,
    "versaoPadrao": "windows-v0.6.4",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "driv3r-decompilation-pc",
    "nome": "DRIV3R (Driver 3)",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "SLES-51617",
    "status": "Port Nativo PC",
    "statusTipo": "playable",
    "repo": "ibtr54/Driv3r-Decompilation",
    "repoUrl": "https://github.com/ibtr54/Driv3r-Decompilation",
    "descricao": "Re-implementation of the game Driv3r (Driver 3) using modern C++",
    "termoBuscaCapa": "Driver_3",
    "capaManual": null,
    "dataAtualizacao": "2026-10-21T20:33:59Z",
    "stars": 5,
    "versaoPadrao": "Port Nativo",
    "tags": [
      "PC",
      "AutoDiscover",
      "C++",
      "Port Nativo"
    ]
  },
  {
    "id": "shadps4-pc",
    "nome": "inFAMOUS: Second Son (shadPS4 Build)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00004",
    "status": "Port Nativo PC",
    "statusTipo": "playable",
    "repo": "axylpup/shadPS4",
    "repoUrl": "https://github.com/axylpup/shadPS4",
    "descricao": "inFAMOUS: Second Son rodando no PC com shadPS4 customizado com suporte a DLSS, alto framerate e mira com mouse.",
    "termoBuscaCapa": "Infamous_Second_Son",
    "capaManual": null,
    "dataAtualizacao": "2026-10-22T21:47:23Z",
    "stars": 279,
    "versaoPadrao": "second-son-v1.1.1",
    "tags": [
      "PS4",
      "AutoDiscover",
      "C++",
      "Port Nativo"
    ]
  },
  {
    "id": "fighting-force-pc",
    "nome": "Fighting Force",
    "console": "PC",
    "consoleNome": "PC Nativo",
    "codigoJogo": "SLUS-00433",
    "status": "Port Nativo PC",
    "statusTipo": "playable",
    "repo": "alexbeavs-ps1-ports/fighting-force-recomp",
    "repoUrl": "https://github.com/alexbeavs-ps1-ports/fighting-force-recomp",
    "descricao": "Fighting Force static recompilation setup project",
    "termoBuscaCapa": "Fighting_Force",
    "capaManual": null,
    "dataAtualizacao": "2026-12-21T04:57:36Z",
    "stars": 10,
    "versaoPadrao": "v0.1.5",
    "tags": [
      "PC",
      "AutoDiscover",
      "Python",
      "Port Nativo"
    ]
  },
  {
    "id": "urban-reign-pc",
    "nome": "Urban Reign",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21209",
    "status": "Port Nativo PC",
    "statusTipo": "playable",
    "repo": "thiagordsfx/urban-reign-recomp",
    "repoUrl": "https://github.com/thiagordsfx/urban-reign-recomp",
    "descricao": "Urban Reign (PS2) static recompilation: native PC port with 60 FPS, high resolution, HD textures and up to 8 players",
    "termoBuscaCapa": "Urban_Reign",
    "capaManual": null,
    "dataAtualizacao": "2026-10-29T15:18:42Z",
    "stars": 100,
    "versaoPadrao": "v1.4.1",
    "tags": [
      "PS2",
      "AutoDiscover",
      "C++",
      "Port Nativo"
    ]
  },
  {
    "id": "marvel-nemesis-recomp-pc",
    "nome": "Marvel Nemesis",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4541038A",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "15Cyber/marvel-nemesis-recomp",
    "repoUrl": "https://github.com/15Cyber/marvel-nemesis-recomp",
    "descricao": "Unofficial native Windows port of Marvel Nemesis: Rise of the Imperfects via Xbox static recompilation. Graphics options, native PC Settings, local Versus and experimental mods. Built with XboxXBERecomp. Source-only alpha; bring your own game.",
    "termoBuscaCapa": "Marvel Nemesis",
    "capaManual": null,
    "dataAtualizacao": "2026-10-29T21:56:31Z",
    "stars": 40,
    "versaoPadrao": "v0.1.0-alpha.4",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "eternaldarknessrecomp-pc",
    "nome": "Eternal Darkness: Sanity's Requiem",
    "console": "GC",
    "consoleNome": "GameCube",
    "codigoJogo": "DOL-GEDE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "griches/EternalDarknessRecomp",
    "repoUrl": "https://github.com/griches/EternalDarknessRecomp",
    "descricao": "Eternal Darkness: Sanity's Requiem static recompilation (DolRecomp + GXRuntime) for Mac, Windows and Linux / Steam Deck. Bring your own disc.",
    "termoBuscaCapa": "Eternal_Darkness",
    "capaManual": null,
    "dataAtualizacao": "2026-12-18T21:41:39Z",
    "stars": 246,
    "versaoPadrao": "v0.10.0",
    "tags": [
      "GC",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "luigis-mansion-recompiled-pc",
    "nome": "Luigi's Mansion",
    "console": "GC",
    "consoleNome": "GameCube",
    "codigoJogo": "DOL-GLME-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "rob646464/luigis-mansion-recompiled",
    "repoUrl": "https://github.com/rob646464/luigis-mansion-recompiled",
    "descricao": "Luigi's Mansion Recompiled: a PC port of Luigi's Mansion (GameCube) built from your own disc",
    "termoBuscaCapa": "Luigi's_Mansion",
    "capaManual": null,
    "dataAtualizacao": "2026-12-17T16:28:05Z",
    "stars": 429,
    "versaoPadrao": "v1.1.8",
    "tags": [
      "GC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "god-of-war-3-remastered-pc-port-ps4-arabic-translation-pc",
    "nome": "God of War III Remastered (Arabic Translation)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA01623",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Mohamed-Moslem-Allouch/God-of-War-3-Remastered-Pc-Port-PS4-Arabic-Translation",
    "repoUrl": "https://github.com/Mohamed-Moslem-Allouch/God-of-War-3-Remastered-Pc-Port-PS4-Arabic-Translation",
    "descricao": "تعريب كامل للعبة god of war 3 ps4",
    "termoBuscaCapa": "God_of_War_III",
    "capaManual": null,
    "dataAtualizacao": "2026-10-15T01:15:21Z",
    "stars": 34,
    "versaoPadrao": "1.0",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível"
    ]
  },
  {
    "id": "wwe-allstars-recomp-pc",
    "nome": "WWE All Stars",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "5451084E",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "shaneomac1337/WWE-AllStars-Recomp",
    "repoUrl": "https://github.com/shaneomac1337/WWE-AllStars-Recomp",
    "descricao": "Unofficial Windows version of WWE All Stars (Xbox 360), recompiled with ReXGlue. Bring your own disc image.",
    "termoBuscaCapa": "WWE_All_Stars",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T00:01:24Z",
    "stars": 81,
    "versaoPadrao": "v2.1.1",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "prototype-pc-slop-pc",
    "nome": "Prototype & Prototype 2",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA01655",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "petrishevgeorgii-debug/prototype-pc-slop",
    "repoUrl": "https://github.com/petrishevgeorgii-debug/prototype-pc-slop",
    "descricao": "Native PC port of PROTOTYPE and PROTOTYPE 2 (experimental) from the PS4 PROTOTYPE BIOHAZARD BUNDLE: keyboard and mouse, FSR 3.1/4, 60 FPS, higher resolutions, in-game menu. No game files included.",
    "termoBuscaCapa": "Prototype_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-12T14:34:06Z",
    "stars": 55,
    "versaoPadrao": "v2.1.0",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "littlebigplanet-3---pc",
    "nome": "LittleBigPlanet 3",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00473",
    "status": "Port Nativo PC",
    "statusTipo": "playable",
    "repo": "TheNIKITO/LittleBigPlanet-3---PC",
    "repoUrl": "https://github.com/TheNIKITO/LittleBigPlanet-3---PC",
    "descricao": "Port nativo e não oficial de LittleBigPlanet 3 (PS4) para Windows, em andamento. Nenhum arquivo do jogo incluído.",
    "termoBuscaCapa": "LittleBigPlanet_3",
    "capaManual": null,
    "dataAtualizacao": "2026-10-18T15:32:06Z",
    "stars": 7,
    "versaoPadrao": "Port Nativo",
    "tags": [
      "PS4",
      "AutoDiscover",
      "C++",
      "Port Nativo"
    ]
  },
  {
    "id": "ctr-nitrofueled-pc",
    "nome": "Crash Team Racing Nitro-Fueled",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA13795",
    "status": "Port Nativo PC",
    "statusTipo": "playable",
    "repo": "GetLostIn/CTR-NitroFueled-PC",
    "repoUrl": "https://github.com/GetLostIn/CTR-NitroFueled-PC",
    "descricao": "Crash Team Racing: Nitro-Fueled (PS4) running natively on Windows 10/11. Windows fork of SacredFire, built on bbport and shadPS4. No game files included.",
    "termoBuscaCapa": "Crash_Team_Racing_Nitro-Fueled",
    "capaManual": null,
    "dataAtualizacao": "2026-10-19T05:02:09Z",
    "stars": 791,
    "versaoPadrao": "v0.4",
    "tags": [
      "PS4",
      "AutoDiscover",
      "C++",
      "Port Nativo"
    ]
  },
  {
    "id": "shaolinmonksrecomp-pc",
    "nome": "Mortal Kombat: Shaolin Monks",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4D57002C",
    "status": "Port Nativo PC",
    "statusTipo": "playable",
    "repo": "OAleex/OpenShao",
    "repoUrl": "https://github.com/OAleex/OpenShao",
    "descricao": "Native port of Mortal Kombat: Shaolin Monks (Xbox) through static recompilation.",
    "termoBuscaCapa": "Mortal_Kombat:_Shaolin_Monks",
    "capaManual": null,
    "dataAtualizacao": "2026-11-21T00:49:23Z",
    "stars": 430,
    "versaoPadrao": "v0.6.0",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "C++",
      "Port Nativo"
    ]
  },
  {
    "id": "athelas-pc",
    "nome": "The Lord of the Rings: The Return of the King (Athelas)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "45410037",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Shagg88/Athelas",
    "repoUrl": "https://github.com/Shagg88/Athelas",
    "descricao": "Play The Return of the King (PC and Xbox) and The Two Towers (Xbox) on a modern PC",
    "termoBuscaCapa": "The_Lord_of_the_Rings:_The_Return_of_the_King_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-07T07:06:58Z",
    "stars": 235,
    "versaoPadrao": "1.9.18",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C",
      "Port Nativo"
    ]
  },
  {
    "id": "god-of-war-ascension-pc",
    "nome": "God of War: Ascension (PC Native)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCES-01741",
    "status": "Em Desenvolvimento",
    "statusTipo": "wip",
    "repo": "arnaldolima1/gow-ascension-pc",
    "repoUrl": "https://github.com/arnaldolima1/gow-ascension-pc",
    "descricao": "Recompilação estática de God of War: Ascension (PS3) rodando nativamente no PC via ps3recomp, com renderização em D3D12/Vulkan e suporte a áudio e textos em PT-BR.",
    "termoBuscaCapa": "God_of_War:_Ascension",
    "capaManual": null,
    "dataAtualizacao": "2026-10-21T00:00:05Z",
    "stars": 455,
    "versaoPadrao": "Port Nativo",
    "tags": [
      "PS3",
      "ps3recomp",
      "Em Desenvolvimento",
      "DirectX 12",
      "Vulkan",
      "PT-BR",
      "C++"
    ]
  },
  {
    "id": "infamous-second-son-pc-port-pc",
    "nome": "inFAMOUS: Second Son (Native Port)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00004",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Castlesea/infamous-second-son-pc-port",
    "repoUrl": "https://github.com/Castlesea/infamous-second-son-pc-port",
    "descricao": "Native Windows port of inFAMOUS Second Son (PS4): custom runtime + Vulkan renderer derived from shadPS4. Bring your own game.",
    "termoBuscaCapa": "Infamous_Second_Son",
    "capaManual": null,
    "dataAtualizacao": "2026-12-06T17:34:20Z",
    "stars": 208,
    "versaoPadrao": "v0.3.1",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "catmidori-gogoackman1recomp-pc",
    "nome": "Go! Go! Ackman (SNES Recomp)",
    "console": "RETRO",
    "consoleNome": "Super Nintendo (SNES)",
    "codigoJogo": "SHVC-ACKJ-JPN",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "catmidori/gogoackman1recomp",
    "repoUrl": "https://github.com/catmidori/gogoackman1recomp",
    "descricao": "Recompilação estática nativa para PC de Go! Go! Ackman (SNES) com suporte a widescreen, vibração no controle, shaders, turbo, rewind, run-ahead, save states e traduções em português e inglês.",
    "termoBuscaCapa": "Go!_Go!_Ackman",
    "capaManual": null,
    "dataAtualizacao": "2026-11-20T21:59:01Z",
    "stars": 8,
    "versaoPadrao": "v1.0.1",
    "tags": [
      "Retro",
      "SNES",
      "Recomp",
      "Banpresto",
      "Akira Toriyama",
      "Widescreen",
      "PT-BR",
      "C"
    ]
  },
  {
    "id": "naruto-the-broken-bond-pc-port-pc",
    "nome": "Naruto: The Broken Bond",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "5553080F",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Auremana666/Naruto-The-Broken-Bond-PC-Port",
    "repoUrl": "https://github.com/Auremana666/Naruto-The-Broken-Bond-PC-Port",
    "descricao": "Unofficial PC port of Naruto: The Broken Bond (Xbox 360) - static recompilation with a full PC options menu. Bring your own game ISO.",
    "termoBuscaCapa": "Naruto:_The_Broken_Bond",
    "capaManual": null,
    "dataAtualizacao": "2026-10-30T19:00:08Z",
    "stars": 72,
    "versaoPadrao": "v2.7",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "unicorn_overlord_pc-pc",
    "nome": "Unicorn Overlord",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA36381",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "hachi23/unicorn_overlord_pc",
    "repoUrl": "https://github.com/hachi23/unicorn_overlord_pc",
    "descricao": "Unicorn Overlord (PS4) native PC port",
    "termoBuscaCapa": "Unicorn Overlord",
    "capaManual": null,
    "dataAtualizacao": "2026-12-28T06:50:30Z",
    "stars": 356,
    "versaoPadrao": "v1.9.2",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "scooby-doo-refrightened-pc",
    "nome": "Scooby-Doo! Night of 100 Frights",
    "console": "GC",
    "consoleNome": "GameCube",
    "codigoJogo": "DOL-GSFE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "josiahg2502-glitch/Scooby-Doo-Refrightened",
    "repoUrl": "https://github.com/josiahg2502-glitch/Scooby-Doo-Refrightened",
    "descricao": "Statically recompiled PC port of Scooby-Doo! Night of 100 Frights (GameCube): true widescreen, up to 4K, HDR, gamepads, launcher.",
    "termoBuscaCapa": "Scooby-Doo!_Night_of_100_Frights",
    "capaManual": null,
    "dataAtualizacao": "2026-10-18T12:39:39Z",
    "stars": 39,
    "versaoPadrao": "v1.0.2",
    "tags": [
      "GC",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "ac4-port-pc",
    "nome": "Armored Core 4",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLUS-30027",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SulphurS16/AC4-Port",
    "repoUrl": "https://github.com/SulphurS16/AC4-Port",
    "descricao": "Unofficial native Windows port of ARMORED CORE 4 (PS3), built from your own copy of the game. Part of Project Glintburn.",
    "termoBuscaCapa": "Armored_Core_4",
    "capaManual": null,
    "dataAtualizacao": "2026-11-14T11:08:38Z",
    "stars": 102,
    "versaoPadrao": "v0.7.0",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "terrariaogc-pc",
    "nome": "Terraria (PS3 1.00 Native Port)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "NPUB30999",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "PPrism/TerrariaOGC",
    "repoUrl": "https://github.com/PPrism/TerrariaOGC",
    "descricao": "A functional decompilation & PC port of the console version of Terraria released on the Xbox 360 & PS3 in 2013.",
    "termoBuscaCapa": "Terraria",
    "capaManual": null,
    "dataAtualizacao": "2026-04-30T09:16:31Z",
    "stars": 82,
    "versaoPadrao": "1.03",
    "tags": [
      "PS3",
      "AutoDiscover",
      "C#"
    ]
  },
  {
    "id": "flow-ps3-port-pc",
    "nome": "flOw (PS3 Native Port)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "NPUA80053",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "sp00nznet/flow",
    "repoUrl": "https://github.com/sp00nznet/flow",
    "descricao": "Primeiro port nativo para PC de flOw da thatgamecompany, reconstruído a partir do binário de PS3 por recompilação estática.",
    "termoBuscaCapa": "Flow_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-14T07:16:19Z",
    "stars": 22,
    "versaoPadrao": "v1.0.0",
    "tags": [
      "PS3",
      "Recomp",
      "thatgamecompany",
      "C++"
    ]
  },
  {
    "id": "drakengard-3-recomp-pc",
    "nome": "Drakengard 3",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLUS-31207",
    "status": "Em Desenvolvimento",
    "statusTipo": "dev",
    "repo": "soyjxck/dod3-recomp",
    "repoUrl": "https://github.com/soyjxck/dod3-recomp",
    "descricao": "Recompilação estática de Drakengard 3 (PS3) para PC nativo utilizando a arquitetura do ps3recomp.",
    "termoBuscaCapa": "Drakengard 3",
    "capaManual": null,
    "dataAtualizacao": "2026-12-23T19:24:51Z",
    "stars": 468,
    "versaoPadrao": "v0.8.12-alpha",
    "tags": [
      "PS3",
      "Recomp",
      "Square Enix",
      "C++"
    ]
  },
  {
    "id": "tokyo-jungle-recomp-pc",
    "nome": "Tokyo Jungle (Recomp)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "NPUA80523",
    "status": "Em Desenvolvimento",
    "statusTipo": "dev",
    "repo": "sp00nznet/tokyojungle",
    "repoUrl": "https://github.com/sp00nznet/tokyojungle",
    "descricao": "Recompilação estática do cult clássico Tokyo Jungle da Sony Japan Studio para executável nativo Windows x86-64.",
    "termoBuscaCapa": "Tokyo_Jungle",
    "capaManual": null,
    "dataAtualizacao": "2026-09-06T12:05:34Z",
    "stars": 23,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "PS3",
      "Recomp",
      "PlayStation",
      "C++"
    ]
  },
  {
    "id": "twisted-metal-2012-recomp-pc",
    "nome": "Twisted Metal (2012)",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BCUS-98106",
    "status": "Em Desenvolvimento",
    "statusTipo": "dev",
    "repo": "sp00nznet/twistedmetal",
    "repoUrl": "https://github.com/sp00nznet/twistedmetal",
    "descricao": "Recompilação estática de Twisted Metal (2012, Eat Sleep Play) do PS3 para executável nativo de Windows via ps3recomp.",
    "termoBuscaCapa": "Twisted Metal (2012 video game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-03T10:19:44Z",
    "stars": 28,
    "versaoPadrao": "v0.1.0",
    "tags": [
      "PS3",
      "Recomp",
      "PlayStation",
      "C++"
    ]
  },
  {
    "id": "acfa-port-pc",
    "nome": "Armored Core: For Answer",
    "console": "PS3",
    "consoleNome": "PlayStation 3",
    "codigoJogo": "BLUS-30193",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SulphurS16/ACFA-Port",
    "repoUrl": "https://github.com/SulphurS16/ACFA-Port",
    "descricao": "Unofficial native Windows port of ARMORED CORE for Answer (PS3), built from your own copy of the game. Part of Project Glintburn.",
    "termoBuscaCapa": "Armored Core For Answer",
    "capaManual": null,
    "dataAtualizacao": "2026-11-14T11:11:52Z",
    "stars": 137,
    "versaoPadrao": "v0.7.6",
    "tags": [
      "PS3",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "bloodborne_mac_port-pc",
    "nome": "Bloodborne Mac",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA03173",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Wooloomooloo2/bloodborne_mac_port",
    "repoUrl": "https://github.com/Wooloomooloo2/bloodborne_mac_port",
    "descricao": "WIP macOS (Apple Silicon) port of the native Bloodborne PC port — Rosetta 2 + MoltenVK/Metal",
    "termoBuscaCapa": "Bloodborne",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T19:41:22Z",
    "stars": 361,
    "versaoPadrao": "mac-v0.8.0-test1",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "project-midas-pc",
    "nome": "GoldenEye 007 (Project Midas)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NGEE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "murkantor/Project-Midas",
    "repoUrl": "https://github.com/murkantor/Project-Midas",
    "descricao": "PC port of GE for Windows and Linux, built from the N64 decompilation. Widescreen, mouse look, modern controller support and in-game settings. Co-op, netplay and mods in development.",
    "termoBuscaCapa": "GoldenEye_007_(1997_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-24T04:41:37Z",
    "stars": 501,
    "versaoPadrao": "v1.1.0",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C"
    ]
  },
  {
    "id": "jetmoto2-recomp-pc",
    "nome": "Jet Moto 2",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCUS-94167",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "goodshepherd23/JetMoto2-Recomp",
    "repoUrl": "https://github.com/goodshepherd23/JetMoto2-Recomp",
    "descricao": "Jet Moto 2 Recompiled - native PC build of Jet Moto 2: Championship Edition (PS1, SCUS-94167) via RecompOne static recompilation. Bring your own disc.",
    "termoBuscaCapa": "Jet Moto 2",
    "capaManual": null,
    "dataAtualizacao": "2026-12-27T06:19:01Z",
    "stars": 17,
    "versaoPadrao": "v0.1.7",
    "tags": [
      "PS1",
      "AutoDiscover",
      "Binário Disponível",
      "C#"
    ]
  },
  {
    "id": "shadowofthecolossus-pc-framegen-pc",
    "nome": "Shadow of the Colossus FrameGen",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA08809",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "nakaionyt/ShadowOfTheColossus-PC-FrameGen",
    "repoUrl": "https://github.com/nakaionyt/ShadowOfTheColossus-PC-FrameGen",
    "descricao": "Shadow of the Colossus (PS4) native PC port with DLSS-G / FSR 3 frame generation: 30 FPS locked, 60 shown. F7 uncaps live. Bring your own game files.",
    "termoBuscaCapa": "Shadow of the Colossus",
    "capaManual": null,
    "dataAtualizacao": "2026-10-17T17:08:26Z",
    "stars": 48,
    "versaoPadrao": "v0.57-fg2",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "crashbandicoot-launcher-pc",
    "nome": "Crash Bandicoot",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCUS-94900",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Matteo842/CrashBandicoot-Launcher",
    "repoUrl": "https://github.com/Matteo842/CrashBandicoot-Launcher",
    "descricao": "Port nativo para PC de Crash Bandicoot baseado na descompilação de PS1 com launcher configurável e suporte a 60 FPS e widescreen.",
    "termoBuscaCapa": "Crash_Bandicoot_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T19:40:20Z",
    "stars": 378,
    "versaoPadrao": "3.1",
    "tags": [
      "PS1",
      "AutoDiscover",
      "Binário Disponível",
      "C#",
      "Naughty Dog"
    ]
  },
  {
    "id": "sms-pc-port-pc",
    "nome": "Super Mario Sunshine",
    "console": "GC",
    "consoleNome": "GameCube",
    "codigoJogo": "GMSE01",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "chasem-dev/sms-pc-port",
    "repoUrl": "https://github.com/chasem-dev/sms-pc-port",
    "descricao": "Port nativo para PC de Super Mario Sunshine com suporte a cutscenes em alta definição via IA, widescreen e taxas de quadros desbloqueadas.",
    "termoBuscaCapa": "Super_Mario_Sunshine",
    "capaManual": null,
    "dataAtualizacao": "2026-10-03T07:14:53Z",
    "stars": 274,
    "versaoPadrao": "hd-cutscenes-ai-v1",
    "tags": [
      "GC",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Nintendo"
    ]
  },
  {
    "id": "dragons-crown-pro-pc-pc",
    "nome": "Dragon's Crown Pro",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA10454",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "saulob/dragons-crown-pro-pc",
    "repoUrl": "https://github.com/saulob/dragons-crown-pro-pc",
    "descricao": "Port nativo e recompilador do aclamado RPG de ação 2D Dragon's Crown Pro para PC.",
    "termoBuscaCapa": "Dragon's_Crown",
    "capaManual": null,
    "dataAtualizacao": "2026-12-20T23:52:20Z",
    "stars": 733,
    "versaoPadrao": "v2.2.0",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Vanillaware",
      "Atlus"
    ]
  },
  {
    "id": "burnout3-pc-pc",
    "nome": "Burnout 3: Takedown",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21050",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "danielgomesvieira2000/burnout3-pc",
    "repoUrl": "https://github.com/danielgomesvieira2000/burnout3-pc",
    "descricao": "Port nativo para PC de Burnout 3: Takedown baseado na recompilação de PlayStation 2.",
    "termoBuscaCapa": "Burnout_3:_Takedown",
    "capaManual": null,
    "dataAtualizacao": "2026-11-15T10:11:12Z",
    "stars": 236,
    "versaoPadrao": "v0.9.0-alpha",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Criterion Games",
      "EA"
    ]
  },
  {
    "id": "swrots-pc-pc",
    "nome": "Star Wars: Episode III – Revenge of the Sith",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4C41000C",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "jedijosh920/SWROTS-PC",
    "repoUrl": "https://github.com/jedijosh920/SWROTS-PC",
    "descricao": "Port nativo e conversão moderna para PC do clássico jogo de combate de Star Wars: Episódio III do Xbox original.",
    "termoBuscaCapa": "Star_Wars:_Episode_III_–_Revenge_of_the_Sith_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-07T01:24:38Z",
    "stars": 160,
    "versaoPadrao": "v0.6.0",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "LucasArts"
    ]
  },
  {
    "id": "letsgo-recomp-pc",
    "nome": "Pokémon: Let's Go, Eevee! & Pikachu!",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "0100187003A36000",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "raulzrrs/letsgo-recomp",
    "repoUrl": "https://github.com/raulzrrs/letsgo-recomp",
    "descricao": "Recompilação nativa para PC de Pokémon: Let's Go, Eevee! & Pikachu! do Nintendo Switch.",
    "termoBuscaCapa": "Pokémon:_Let's_Go,_Pikachu!_and_Let's_Go,_Eevee!",
    "capaManual": null,
    "dataAtualizacao": "2026-11-21T21:02:38Z",
    "stars": 358,
    "versaoPadrao": "v0.7.8",
    "tags": [
      "Switch",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Game Freak",
      "Nintendo"
    ]
  },
  {
    "id": "doa3-re-pc",
    "nome": "Dead or Alive 3 (doa3-re)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4B560005",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "NoRain211/doa3-re",
    "repoUrl": "https://github.com/NoRain211/doa3-re",
    "descricao": "Engenharia reversa e port nativo de Dead or Alive 3 do Xbox original para PC.",
    "termoBuscaCapa": "Dead_or_Alive_3",
    "capaManual": null,
    "dataAtualizacao": "2026-12-25T12:10:01Z",
    "stars": 89,
    "versaoPadrao": "v0.9.0",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Team Ninja",
      "Tecmo"
    ]
  },
  {
    "id": "silent-hill-decomp-pc",
    "nome": "Silent Hill",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00707",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SlickAmogus/sh1pc",
    "repoUrl": "https://github.com/SlickAmogus/sh1pc",
    "descricao": "Descompilação completa e port nativo de Silent Hill (PS1) para PC com melhorias gráficas e suporte a controles modernos.",
    "termoBuscaCapa": "Silent_Hill_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T09:01:00Z",
    "stars": 999,
    "versaoPadrao": "modules",
    "tags": [
      "PS1",
      "AutoDiscover",
      "Binário Disponível",
      "C",
      "Konami",
      "Team Silent"
    ]
  },
  {
    "id": "condemned2recomp-pc",
    "nome": "Condemned 2: Bloodshot",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "534507E2",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "psxrestore/Condemned2Recomp",
    "repoUrl": "https://github.com/psxrestore/Condemned2Recomp",
    "descricao": "Recompilação estática nativa para PC do survival horror cult Condemned 2: Bloodshot de Xbox 360.",
    "termoBuscaCapa": "Condemned_2:_Bloodshot",
    "capaManual": null,
    "dataAtualizacao": "2026-11-16T09:46:59Z",
    "stars": 328,
    "versaoPadrao": "0.6.1",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Monolith Productions",
      "Sega"
    ]
  },
  {
    "id": "banjo-tooie-scurvy-dog-port-pc",
    "nome": "Banjo-Tooie",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NB7E-USA",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "some-scurvy-dog/banjo-tooie-scurvy-dog-port",
    "repoUrl": "https://github.com/some-scurvy-dog/banjo-tooie-scurvy-dog-port",
    "descricao": "Port nativo para PC de Banjo-Tooie com suporte a 60 FPS, widescreen, renderizador DirectX/OpenGL moderno e melhorias de qualidade de vida.",
    "termoBuscaCapa": "Banjo-Tooie",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T17:07:41Z",
    "stars": 123,
    "versaoPadrao": "v0.1.0-alpha.6.1",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C",
      "Rare",
      "Nintendo"
    ]
  },
  {
    "id": "opentricky-pc",
    "nome": "SSX Tricky",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20326",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "GiZcesi/OpenTricky",
    "repoUrl": "https://github.com/GiZcesi/OpenTricky",
    "descricao": "Recriação e port nativo de motor para PC de SSX Tricky, trazendo de volta o clássico snowboarding em alta fidelidade.",
    "termoBuscaCapa": "SSX_Tricky",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T23:08:35Z",
    "stars": 218,
    "versaoPadrao": "v0.2.1",
    "tags": [
      "PS2",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "EA Sports BIG"
    ]
  },
  {
    "id": "estacado-the-darkness-recomp-pc",
    "nome": "The Darkness",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "545407EC",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "invinceble55-wq/Estacado-The-Darkness-Recomp",
    "repoUrl": "https://github.com/invinceble55-wq/Estacado-The-Darkness-Recomp",
    "descricao": "Recompilação nativa para PC (Estacado) do clássico shooter sobrenatural The Darkness da Starbreeze Studios (Xbox 360).",
    "termoBuscaCapa": "The_Darkness_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T19:38:14Z",
    "stars": 205,
    "versaoPadrao": "v0.16.1",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Starbreeze",
      "2K"
    ]
  },
  {
    "id": "opencmr2-pc",
    "nome": "Colin McRae Rally 2.0",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLES-02605",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "pablocpas/OpenCMR2",
    "repoUrl": "https://github.com/pablocpas/OpenCMR2",
    "descricao": "Reimplementação e port nativo de Colin McRae Rally 2.0 para PC com suporte a resoluções ultrawide e volante moderno.",
    "termoBuscaCapa": "Colin_McRae_Rally_2.0",
    "capaManual": null,
    "dataAtualizacao": "2026-12-24T15:14:15Z",
    "stars": 311,
    "versaoPadrao": "v1.10.1",
    "tags": [
      "PS1",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Codemasters"
    ]
  },
  {
    "id": "goldeneye-007-xbla-pc-recomp-pc",
    "nome": "GoldenEye 007 (XBLA Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "584109C4",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "CaiusCodes/GoldenEye-007-XBLA-PC-Recomp",
    "repoUrl": "https://github.com/CaiusCodes/GoldenEye-007-XBLA-PC-Recomp",
    "descricao": "Recompilação nativa para PC da remasterização cancelada de GoldenEye 007 para Xbox Live Arcade (XBLA).",
    "termoBuscaCapa": "GoldenEye_007_(1997_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T16:09:08Z",
    "stars": 160,
    "versaoPadrao": "v1.0.0",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Rare"
    ]
  },
  {
    "id": "sacredstonesrecomp-pc",
    "nome": "Fire Emblem: The Sacred Stones",
    "console": "GBA",
    "consoleNome": "Game Boy Advance",
    "codigoJogo": "AGB-BE8E-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Lordingard/SacredStonesRecomp",
    "repoUrl": "https://github.com/Lordingard/SacredStonesRecomp",
    "descricao": "Recompilação nativa para PC de Fire Emblem: The Sacred Stones (GBA) com alta taxa de quadros e gráficos nítidos.",
    "termoBuscaCapa": "Fire_Emblem:_The_Sacred_Stones",
    "capaManual": null,
    "dataAtualizacao": "2026-10-17T22:04:00Z",
    "stars": 40,
    "versaoPadrao": "v0.1.20",
    "tags": [
      "GBA",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Intelligent Systems",
      "Nintendo"
    ]
  },
  {
    "id": "thps2-cumulative-patch-pc",
    "nome": "Tony Hawk's Pro Skater 2",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-01066",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "DCxDemo/THPS2-Cumulative-Patch",
    "repoUrl": "https://github.com/DCxDemo/THPS2-Cumulative-Patch",
    "descricao": "Port nativo e patch cumulativo definitivo para PC de Tony Hawk's Pro Skater 2 com resolução moderna e suporte a novos controles.",
    "termoBuscaCapa": "Tony_Hawk's_Pro_Skater_2",
    "capaManual": null,
    "dataAtualizacao": "2023-10-02T19:59:58Z",
    "stars": 56,
    "versaoPadrao": "r6",
    "tags": [
      "PS1",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Neversoft",
      "Activision"
    ]
  },
  {
    "id": "pilotwings-64-recomp-pc",
    "nome": "Pilotwings 64",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NPWE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "danielgomesvieira2000/pilotwings-64-recomp",
    "repoUrl": "https://github.com/danielgomesvieira2000/pilotwings-64-recomp",
    "descricao": "Port nativo de Pilotwings 64 para PC via recompilação estática com suporte a altas resoluções e framerate fluido.",
    "termoBuscaCapa": "Pilotwings_64",
    "capaManual": null,
    "dataAtualizacao": "2026-09-17T17:14:55Z",
    "stars": 83,
    "versaoPadrao": "v0.1.1",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Nintendo",
      "Paradigm Entertainment"
    ]
  },
  {
    "id": "xmd-recompiled-pc",
    "nome": "X-Men Destiny",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "415608C4",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "florinp93/xmd-recompiled",
    "repoUrl": "https://github.com/florinp93/xmd-recompiled",
    "descricao": "Recompilação estática para PC do RPG de ação X-Men Destiny de Xbox 360.",
    "termoBuscaCapa": "X-Men:_Destiny",
    "capaManual": null,
    "dataAtualizacao": "2026-12-07T16:41:21Z",
    "stars": 40,
    "versaoPadrao": "v0.1.0-alpha.4",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Silicon Knights",
      "Activision"
    ]
  },
  {
    "id": "skullburglar-pc",
    "nome": "50 Cent: Blood on the Sand",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "54510829",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "nlwstein/skullburglar",
    "repoUrl": "https://github.com/nlwstein/skullburglar",
    "descricao": "Recompilação nativa para PC do shooter cult em terceira pessoa 50 Cent: Blood on the Sand de Xbox 360.",
    "termoBuscaCapa": "50_Cent:_Blood_on_the_Sand",
    "capaManual": null,
    "dataAtualizacao": "2026-10-15T20:17:40Z",
    "stars": 87,
    "versaoPadrao": "issue-12-test-build",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Swordfish Studios",
      "THQ"
    ]
  },
  {
    "id": "body-harvest-recomp-pc",
    "nome": "Body Harvest",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NBHE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "danielgomesvieira2000/body-harvest-recomp",
    "repoUrl": "https://github.com/danielgomesvieira2000/body-harvest-recomp",
    "descricao": "Port nativo para PC de Body Harvest (N64), o lendário precursor 3D de GTA criado pela DMA Design (Rockstar North).",
    "termoBuscaCapa": "Body_Harvest",
    "capaManual": null,
    "dataAtualizacao": "2026-09-17T15:33:03Z",
    "stars": 36,
    "versaoPadrao": "v0.1.0",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "DMA Design",
      "Rockstar"
    ]
  },
  {
    "id": "hybrid-heaven-recomp-pc",
    "nome": "Hybrid Heaven",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NHYE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "danielgomesvieira2000/hybrid-heaven-recomp",
    "repoUrl": "https://github.com/danielgomesvieira2000/hybrid-heaven-recomp",
    "descricao": "Port nativo para PC de Hybrid Heaven (N64) da Konami, misturando RPG tático e ação em terceira pessoa.",
    "termoBuscaCapa": "Hybrid_Heaven",
    "capaManual": null,
    "dataAtualizacao": "2026-09-19T19:30:25Z",
    "stars": 19,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Konami"
    ]
  },
  {
    "id": "rage-wars-recompiled-pc",
    "nome": "Turok: Rage Wars",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NRWE-USA",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "ArtfulRascal8/rage-wars-recompiled",
    "repoUrl": "https://github.com/ArtfulRascal8/rage-wars-recompiled",
    "descricao": "Port nativo para PC de Turok: Rage Wars via recompilação estática com suporte a multiplayer e renderização moderna.",
    "termoBuscaCapa": "Turok:_Rage_Wars",
    "capaManual": null,
    "dataAtualizacao": "2026-10-15T18:47:34Z",
    "stars": 17,
    "versaoPadrao": "v0.5.0-beta.1",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Iguana Entertainment",
      "Acclaim"
    ]
  },
  {
    "id": "acgc-pc-port-pc",
    "nome": "Animal Crossing",
    "console": "GC",
    "consoleNome": "GameCube",
    "codigoJogo": "GAFE01",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "flyngmt/Nookery",
    "repoUrl": "https://github.com/flyngmt/Nookery",
    "descricao": "Port nativo para PC de Animal Crossing de GameCube com áudio em alta fidelidade e opções de qualidade de vida.",
    "termoBuscaCapa": "Animal_Crossing_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-02T19:31:17Z",
    "stars": 1663,
    "versaoPadrao": "v1.0.0",
    "tags": [
      "GC",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Nintendo"
    ]
  },
  {
    "id": "fifa-street-pc-port-pc",
    "nome": "FIFA Street (2012)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "4541099E",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "samuelit0davila/fifa-street-pc-port",
    "repoUrl": "https://github.com/samuelit0davila/fifa-street-pc-port",
    "descricao": "Port nativo para PC do aclamado reboot de FIFA Street (2012) de Xbox 360.",
    "termoBuscaCapa": "FIFA_Street_(2012_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-14T22:10:27Z",
    "stars": 567,
    "versaoPadrao": "v2.1.5-online-beta",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "EA Sports"
    ]
  },
  {
    "id": "uncharted-the-nathan-drake-collection-pc-port-pc",
    "nome": "Uncharted: The Nathan Drake Collection",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA02320",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "bc160201983/Uncharted-The-Nathan-Drake-Collection-PC-port",
    "repoUrl": "https://github.com/bc160201983/Uncharted-The-Nathan-Drake-Collection-PC-port",
    "descricao": "Port nativo para PC da trilogia remasterizada Uncharted: The Nathan Drake Collection (PS4).",
    "termoBuscaCapa": "Uncharted:_The_Nathan_Drake_Collection",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T09:36:25Z",
    "stars": 944,
    "versaoPadrao": "v0.9.5",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Naughty Dog",
      "Bluepoint"
    ]
  },
  {
    "id": "sf-pc-port-pc",
    "nome": "Star Fox",
    "console": "Retro",
    "consoleNome": "Super Nintendo (SNES)",
    "codigoJogo": "SNS-FO-USA",
    "status": "Jogável (Source Port)",
    "statusTipo": "jogavel",
    "repo": "Madxbio97/SF-pc-port",
    "repoUrl": "https://github.com/Madxbio97/SF-pc-port",
    "descricao": "Port nativo para PC do lendário Star Fox de SNES com chip Super FX recriado para alto desempenho em computadores modernos.",
    "termoBuscaCapa": "Star_Fox_(1993_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-18T13:45:19Z",
    "stars": 169,
    "versaoPadrao": "0.2.0-beta.4",
    "tags": [
      "Retro",
      "SNES",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Nintendo"
    ]
  },
  {
    "id": "tka-pc-port-pc",
    "nome": "Techno Kitten Adventure",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "585507E7",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "shadowartist201/TKA-PC-Port",
    "repoUrl": "https://github.com/shadowartist201/TKA-PC-Port",
    "descricao": "Port nativo para PC do frenético clássico indie Techno Kitten Adventure (XBLIG / Xbox 360).",
    "termoBuscaCapa": "Techno_Kitten_Adventure",
    "capaManual": null,
    "dataAtualizacao": "2025-08-15T04:18:30Z",
    "stars": 68,
    "versaoPadrao": "beta-v0.7",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Indie"
    ]
  },
  {
    "id": "medievil_2019_pc_port-pc",
    "nome": "MediEvil (2019)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA12981",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "bc160201983/medievil_2019_pc_port",
    "repoUrl": "https://github.com/bc160201983/medievil_2019_pc_port",
    "descricao": "Port nativo para PC do remake de 2019 de MediEvil (PS4) com Sir Daniel Fortesque.",
    "termoBuscaCapa": "MediEvil_(2019_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-10T13:15:06Z",
    "stars": 326,
    "versaoPadrao": "v1.4.0",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Other Ocean",
      "Sony"
    ]
  },
  {
    "id": "zombies-ate-my-neighbors-pc-port-pc",
    "nome": "Zombies Ate My Neighbors",
    "console": "Retro",
    "consoleNome": "Super Nintendo / Mega Drive",
    "codigoJogo": "SNS-ZA-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "moshferatu/zombies-ate-my-neighbors-pc-port",
    "repoUrl": "https://github.com/moshferatu/zombies-ate-my-neighbors-pc-port",
    "descricao": "Port nativo para PC do clássico cooperativo cult Zombies Ate My Neighbors da LucasArts.",
    "termoBuscaCapa": "Zombies_Ate_My_Neighbors",
    "capaManual": null,
    "dataAtualizacao": "2026-10-28T20:07:49Z",
    "stars": 39,
    "versaoPadrao": "20261028",
    "tags": [
      "Retro",
      "SNES",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "LucasArts",
      "Konami"
    ]
  },
  {
    "id": "ctr-pc-port-pc",
    "nome": "Crash Team Racing",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCUS-94426",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "NyperYuhgard/CTR-PC-Port",
    "repoUrl": "https://github.com/NyperYuhgard/CTR-PC-Port",
    "descricao": "Port nativo para PC de Crash Team Racing (PS1) com suporte a 60 FPS, tela panorâmica widescreen e controles modernos.",
    "termoBuscaCapa": "Crash_Team_Racing",
    "capaManual": null,
    "dataAtualizacao": "2026-07-20T06:30:02Z",
    "stars": 17,
    "versaoPadrao": "Open-Beta-1.7",
    "tags": [
      "PS1",
      "AutoDiscover",
      "Binário Disponível",
      "C",
      "Naughty Dog",
      "Sony"
    ]
  },
  {
    "id": "laytonmotdmpcport-pc",
    "nome": "Professor Layton and the Mansion of the Deathly Mirror",
    "console": "Retro",
    "consoleNome": "Retro / Celular",
    "codigoJogo": "L5-MOTDM",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "LaytonLostMedia/LaytonMotdmPcPort",
    "repoUrl": "https://github.com/LaytonLostMedia/LaytonMotdmPcPort",
    "descricao": "Port nativo e restauração para PC do jogo perdido Professor Layton and the Mansion of the Deathly Mirror.",
    "termoBuscaCapa": "Professor_Layton_and_the_Curious_Village",
    "capaManual": null,
    "dataAtualizacao": "2025-10-30T12:32:14Z",
    "stars": 18,
    "versaoPadrao": "2.0",
    "tags": [
      "Retro",
      "AutoDiscover",
      "Binário Disponível",
      "C#",
      "Level-5"
    ]
  },
  {
    "id": "battletanx-global-assault-pc-port-pc",
    "nome": "BattleTanx: Global Assault",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NBGE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TheGh0stShip/BattleTanx-Global-Assault-PC-Port",
    "repoUrl": "https://github.com/TheGh0stShip/BattleTanx-Global-Assault-PC-Port",
    "descricao": "Port nativo para PC do frenético jogo de combate de tanques BattleTanx: Global Assault de Nintendo 64.",
    "termoBuscaCapa": "BattleTanx:_Global_Assault",
    "capaManual": null,
    "dataAtualizacao": "2026-10-13T19:08:22Z",
    "stars": 23,
    "versaoPadrao": "v0.2.5",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "3DO"
    ]
  },
  {
    "id": "the-order-1886-pc-port-pc",
    "nome": "The Order: 1886",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00763",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "IgorAugustoHH/The-Order-1886-PC-Port",
    "repoUrl": "https://github.com/IgorAugustoHH/The-Order-1886-PC-Port",
    "descricao": "Port nativo para PC do jogo de ação cinematográfico em terceira pessoa The Order: 1886 (PS4).",
    "termoBuscaCapa": "The_Order:_1886",
    "capaManual": null,
    "dataAtualizacao": "2026-12-02T05:43:52Z",
    "stars": 335,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Ready at Dawn",
      "Sony"
    ]
  },
  {
    "id": "cvlod_recomp-pc",
    "nome": "Castlevania: Legacy of Darkness",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NCLE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "fliperama86/cvlod_recomp",
    "repoUrl": "https://github.com/fliperama86/cvlod_recomp",
    "descricao": "Port nativo para PC de Castlevania: Legacy of Darkness (N64) via recompilação estática com gráficos aprimorados e taxa de quadros suave.",
    "termoBuscaCapa": "Castlevania:_Legacy_of_Darkness",
    "capaManual": null,
    "dataAtualizacao": "2026-10-23T15:17:26Z",
    "stars": 153,
    "versaoPadrao": "v0.2.29",
    "tags": [
      "N64",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Konami"
    ]
  },
  {
    "id": "asuras-wrath-recomp-pc",
    "nome": "Asura's Wrath",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "4343081F",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "PauloUbirajara/asuras-wrath-recomp",
    "repoUrl": "https://github.com/PauloUbirajara/asuras-wrath-recomp",
    "descricao": "Recompilação nativa para PC de Asura's Wrath de Xbox 360, rodando o espetáculo épico da Capcom a altas resoluções e framerate nativo.",
    "termoBuscaCapa": "Asura's_Wrath",
    "capaManual": null,
    "dataAtualizacao": "2026-12-28T23:57:33Z",
    "stars": 225,
    "versaoPadrao": "v0.5.2",
    "tags": [
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "CyberConnect2",
      "Capcom"
    ]
  },
  {
    "id": "gr2_pc-pc",
    "nome": "Gravity Rush 2",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA03694",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "HayatoG/gr2_pc",
    "repoUrl": "https://github.com/HayatoG/gr2_pc",
    "descricao": "Port nativo para PC das aventuras gravitacionais de Kat em Gravity Rush 2 (PS4).",
    "termoBuscaCapa": "Gravity_Rush_2",
    "capaManual": null,
    "dataAtualizacao": "2026-10-24T03:01:09Z",
    "stars": 201,
    "versaoPadrao": "v2026.10.24-a2e69a1",
    "tags": [
      "PS4",
      "AutoDiscover",
      "Binário Disponível",
      "C++",
      "Japan Studio",
      "Sony"
    ]
  },
  {
    "id": "demons-souls-ps5-pc",
    "nome": "Demon's Souls Remake (PS5 PC Native Port)",
    "console": "PS5",
    "consoleNome": "PlayStation 5",
    "codigoJogo": "PPSA01342",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "ymatrix1/PortPS5",
    "repoUrl": "https://github.com/ymatrix1/PortPS5",
    "descricao": "Execução e port nativo para PC de Demon's Souls Remake (Bluepoint/Japan Studio) via conversão direta de binários x86-64 para Vulkan em 60/120 FPS.",
    "termoBuscaCapa": "Demon's_Souls_(2020_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-17T11:40:00Z",
    "stars": 459,
    "versaoPadrao": "v0.3.1-demons",
    "tags": [
      "PS5",
      "Bluepoint",
      "FromSoftware",
      "Soulslike",
      "Vulkan",
      "4K 60FPS"
    ]
  },
  {
    "id": "astros-playroom-ps5-pc",
    "nome": "Astro's Playroom (PS5 PC Native Port)",
    "console": "PS5",
    "consoleNome": "PlayStation 5",
    "codigoJogo": "PPSA01325",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "boykopovar/AnyPS5",
    "repoUrl": "https://github.com/boykopovar/AnyPS5",
    "descricao": "Port nativo para computadores de Astro's Playroom executando assets e binários x86-64 do PS5 através de camada gráfica Vulkan com suporte a controle DualSense.",
    "termoBuscaCapa": "Astro's_Playroom",
    "capaManual": null,
    "dataAtualizacao": "2026-12-12T11:24:37Z",
    "stars": 64135,
    "versaoPadrao": "v0.1.6",
    "tags": [
      "PS5",
      "Team Asobi",
      "Astro Bot",
      "Platformer",
      "Vulkan"
    ]
  },
  {
    "id": "infamous-second-son-pc",
    "nome": "inFAMOUS: Second Son (PC Native)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00223",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "HayatoG/iss_pc",
    "repoUrl": "https://github.com/HayatoG/iss_pc",
    "descricao": "Port nativo para PC (Windows e Linux) em C++ de inFAMOUS Second Son. Lançador integrado com suporte a gráficos personalizados, sensores de movimento e framerate desbloqueado.",
    "termoBuscaCapa": "Infamous_Second_Son",
    "capaManual": null,
    "dataAtualizacao": "2026-12-05T07:48:23Z",
    "stars": 1409,
    "versaoPadrao": "v2026.12.05-6eeab66",
    "tags": [
      "PS4",
      "Sucker Punch",
      "inFAMOUS",
      "Delsin Rowe",
      "Vulkan",
      "PC Native"
    ]
  },
  {
    "id": "shadow-of-the-colossus-pc",
    "nome": "Shadow of the Colossus (Remake 2018)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA08809",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "AjncSystem/ShadowOfTheColossus-PC",
    "repoUrl": "https://github.com/AjncSystem/ShadowOfTheColossus-PC",
    "descricao": "Port nativo para Windows do remake de Shadow of the Colossus (PS4, CUSA08809). Requer dump pessoal do jogo.",
    "termoBuscaCapa": "Shadow_of_the_Colossus_(2018_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T15:27:29Z",
    "stars": 2297,
    "versaoPadrao": "v0.81.7",
    "tags": [
      "PS4",
      "Sony",
      "Action-Adventure",
      "DirectX 12/Vulkan",
      "CUSA08809"
    ]
  },
  {
    "id": "bloodborne-supermedo-pc",
    "nome": "BloodBorne for Windows (Standalone Recomp)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA03173",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Supermedo/bloodborne_pc",
    "repoUrl": "https://github.com/Supermedo/bloodborne_pc",
    "descricao": "Port autônomo e executável direto para Windows de Bloodborne com patches de estabilidade, desbloqueio de taxa de quadros e renderizador Vulkan integrado.",
    "termoBuscaCapa": "Bloodborne",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T11:41:12Z",
    "stars": 6250,
    "versaoPadrao": "windows-v1.9.12",
    "tags": [
      "PS4",
      "FromSoftware",
      "Bloodborne",
      "Windows",
      "Vulkan"
    ]
  },
  {
    "id": "the-last-guardian-pc",
    "nome": "The Last Guardian",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA03627",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "HayatoG/tlg_pc",
    "repoUrl": "https://github.com/HayatoG/tlg_pc",
    "descricao": "Port nativo para PC (Windows e Linux) de The Last Guardian, executando assets diretamente do dump original do PS4 via Vulkan.",
    "termoBuscaCapa": "The_Last_Guardian",
    "capaManual": null,
    "dataAtualizacao": "2026-11-14T21:30:45Z",
    "stars": 639,
    "versaoPadrao": "v2026.11.14-ee3327d",
    "tags": [
      "PS4",
      "Sony",
      "Team Ico",
      "Fumito Ueda",
      "Vulkan",
      "CUSA03627"
    ]
  },
  {
    "id": "pt-pc-native",
    "nome": "P.T. (Silent Hills Teaser)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA01127",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "LoreanXavier/pt-pc",
    "repoUrl": "https://github.com/LoreanXavier/pt-pc",
    "descricao": "Port nativo para PC em C++ com renderizador Vulkan do clássico teaser de horror psicológico P.T. de Hideo Kojima.",
    "termoBuscaCapa": "P.T._(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T10:55:09Z",
    "stars": 2710,
    "versaoPadrao": "v1.1.9",
    "tags": [
      "PS4",
      "Konami",
      "Kojima",
      "Horror",
      "Vulkan",
      "CUSA01127"
    ]
  },
  {
    "id": "driveclub-pc-port",
    "nome": "Driveclub (PC Native Vulkan / Port)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00093",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "BlackLineInteractive/Driveclub-Port",
    "repoUrl": "https://github.com/BlackLineInteractive/Driveclub-Port",
    "descricao": "Port nativo em andamento de Driveclub para computadores com tradução de chamadas de GPU direta para Vulkan/Metal e execução x86-64 direta.",
    "termoBuscaCapa": "Driveclub",
    "capaManual": null,
    "dataAtualizacao": "2026-10-14T19:30:00Z",
    "stars": 131,
    "versaoPadrao": "v0.2.1-alpha",
    "tags": [
      "Driveclub",
      "PS4",
      "Corrida",
      "Vulkan",
      "Direct Port"
    ]
  },
  {
    "id": "bloodborne-recomp-native",
    "nome": "Bloodborne Recompiled (C++ Recomp)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00207",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "bloodborne-native/bloodborne-recomp",
    "repoUrl": "https://github.com/bloodborne-native/bloodborne-recomp",
    "descricao": "Projeto de recompilação estática do binário de Bloodborne para C++ e código de máquina nativo x86-64 com suporte a 120 FPS e 4K.",
    "termoBuscaCapa": "Bloodborne",
    "capaManual": null,
    "dataAtualizacao": "2026-10-28T01:25:31Z",
    "stars": 65,
    "versaoPadrao": "toolchain-llvm-23.1.4",
    "tags": [
      "Bloodborne",
      "PS4",
      "Recomp",
      "FromSoftware",
      "Soulslike"
    ]
  },
  {
    "id": "uncharted-nathan-drake-collection-pc",
    "nome": "Uncharted: The Nathan Drake Collection (PC Native)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA02320",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Supermedo/uncharted_pc",
    "repoUrl": "https://github.com/Supermedo/uncharted_pc",
    "descricao": "Port nativo autônomo para Windows de Uncharted: The Nathan Drake Collection por SuperMedo. Executa os binários x86 nativamente com tradução Vulkan em 60/120 FPS.",
    "termoBuscaCapa": "Uncharted:_The_Nathan_Drake_Collection",
    "capaManual": null,
    "dataAtualizacao": "2026-12-17T22:59:19Z",
    "stars": 2528,
    "versaoPadrao": "v0.3.17",
    "tags": [
      "PS4",
      "Uncharted",
      "Nathan Drake",
      "Naughty Dog",
      "Vulkan",
      "Windows Native"
    ]
  },
  {
    "id": "opengoal-jak-project",
    "nome": "Jak and Daxter: The Precursor Legacy & Jak II (OpenGOAL)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97124",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "open-goal/jak-project",
    "repoUrl": "https://github.com/open-goal/jak-project",
    "descricao": "Recompilador e port nativo de GOAL para x86-64 rodando Jak 1 e Jak 2 da Naughty Dog a 144+ FPS com suporte total a teclado, mouse e mods.",
    "termoBuscaCapa": "Jak_and_Daxter:_The_Precursor_Legacy",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T19:02:03Z",
    "stars": 3720,
    "versaoPadrao": "v0.4.3",
    "tags": [
      "PS2",
      "Sony",
      "Naughty Dog",
      "OpenGOAL",
      "144 FPS",
      "Widescreen"
    ]
  },
  {
    "id": "ico-ps2-pc",
    "nome": "Ico PC Port (Recompiled)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCES-50760",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "nathanialf/ico-pc",
    "repoUrl": "https://github.com/nathanialf/ico-pc",
    "descricao": "Port nativo de Ico (PS2) para PC com suporte a 60 FPS, câmera livre moderna, widescreen e resolução nativa em alta definição.",
    "termoBuscaCapa": "Ico_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T09:59:38Z",
    "stars": 680,
    "versaoPadrao": "v0.12.9",
    "tags": [
      "PS2",
      "Sony",
      "Team Ico",
      "Fumito Ueda",
      "Widescreen"
    ]
  },
  {
    "id": "god-of-war-ps2-recomp",
    "nome": "God of War PS2 (Tobiichi Recomp)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCES-53133",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "YYOzcan/Tobiichi-Port",
    "repoUrl": "https://github.com/YYOzcan/Tobiichi-Port",
    "descricao": "Port nativo para PC do primeiro God of War (PS2) utilizando recompilação estática direta de instruções MIPS R5900 para código C++ nativo.",
    "termoBuscaCapa": "God_of_War_(2005_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-17T12:51:00Z",
    "stars": 61,
    "versaoPadrao": "v0.1.0",
    "tags": [
      "PS2",
      "Sony",
      "Santa Monica",
      "Kratos",
      "Hack and Slash"
    ]
  },
  {
    "id": "silent-hill-2-recomp-ps2",
    "nome": "Silent Hill 2 (sh2-nx PC)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20228",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "cutarev/sh2-nx",
    "repoUrl": "https://github.com/cutarev/sh2-nx",
    "descricao": "Port nativo moderno de Silent Hill 2 para PC baseado na engenharia reversa do binário de PlayStation 2 com correções completas de áudio e renderização.",
    "termoBuscaCapa": "Silent_Hill_2",
    "capaManual": null,
    "dataAtualizacao": "2026-11-09T19:32:48Z",
    "stars": 71,
    "versaoPadrao": "v1.03",
    "tags": [
      "PS2",
      "Konami",
      "Silent Hill",
      "Horror",
      "Team Silent"
    ]
  },
  {
    "id": "castlevania-sotn-recomp",
    "nome": "Castlevania: Symphony of the Night (SymphonyRecomp)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00067",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "BlackLabelHQ/SymphonyRecomp",
    "repoUrl": "https://github.com/BlackLabelHQ/SymphonyRecomp",
    "descricao": "Recompilação estática nativa de Castlevania: SOTN para PC trazendo 60 FPS perfeito, suporte ultrawide e áudio de alta fidelidade sem delay.",
    "termoBuscaCapa": "Castlevania:_Symphony_of_the_Night",
    "capaManual": null,
    "dataAtualizacao": "2026-12-04T01:51:42Z",
    "stars": 1287,
    "versaoPadrao": "v1.3.0p",
    "tags": [
      "PS1",
      "Konami",
      "Castlevania",
      "Alucard",
      "Metroidvania",
      "Recompilação"
    ]
  },
  {
    "id": "wipeout-rewrite-pc",
    "nome": "WipEout Rewrite (PS1 PC Port)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCES-00010",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "phoboslab/wipeout-rewrite",
    "repoUrl": "https://github.com/phoboslab/wipeout-rewrite",
    "descricao": "Reescrita e port nativo completo em C de WipEout (1995) com renderizador modernizado, suporte a 120+ FPS, widescreen e áudio CD original.",
    "termoBuscaCapa": "Wipeout_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-16T23:24:00Z",
    "stars": 3029,
    "versaoPadrao": "v1.0.0",
    "tags": [
      "PS1",
      "Psygnosis",
      "Anti-Gravity Racing",
      "Pure C",
      "High FPS"
    ]
  },
  {
    "id": "devilutionx-diablo",
    "nome": "DevilutionX (Diablo 1 Native Port)",
    "console": "PS1",
    "consoleNome": "PlayStation 1 / PC",
    "codigoJogo": "SLUS-00619",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "diasurgical/devilutionX",
    "repoUrl": "https://github.com/diasurgical/devilutionX",
    "descricao": "Port nativo completo de Diablo e Hellfire para plataformas modernas com suporte a monitores ultrawide, multiplayer online estável e correções de bugs.",
    "termoBuscaCapa": "Diablo_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T05:09:07Z",
    "stars": 10163,
    "versaoPadrao": "1.5.6",
    "tags": [
      "PS1",
      "Blizzard",
      "ARPG",
      "Multiplayer",
      "Ultrawide"
    ]
  },
  {
    "id": "openlara-tomb-raider",
    "nome": "OpenLara (Classic Tomb Raider 1/2/3)",
    "console": "PS1",
    "consoleNome": "PlayStation 1 / Saturn",
    "codigoJogo": "SLUS-00152",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "XProger/OpenLara",
    "repoUrl": "https://github.com/XProger/OpenLara",
    "descricao": "Engine nativa open-source e port de Tomb Raider 1, 2 e 3 com iluminação dinâmica avançada, câmera livre em terceira ou primeira pessoa e 144+ FPS.",
    "termoBuscaCapa": "Tomb_Raider_(1996_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2019-01-11T07:42:30Z",
    "stars": 5189,
    "versaoPadrao": "latest",
    "tags": [
      "PS1",
      "Core Design",
      "Lara Croft",
      "OpenGL",
      "144 FPS"
    ]
  },
  {
    "id": "resident-evil-3-recomp",
    "nome": "Resident Evil 3: Nemesis (RE-Visited)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00923",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "BrazilianHobbyist/Project-RE-Visited-RE3",
    "repoUrl": "https://github.com/BrazilianHobbyist/Project-RE-Visited-RE3",
    "descricao": "Port nativo de Resident Evil 3: Nemesis para PC com renderizador 3D melhorado, controles modernos e suporte nativo a monitores widescreen.",
    "termoBuscaCapa": "Resident_Evil_3:_Nemesis",
    "capaManual": null,
    "dataAtualizacao": "2026-11-12T00:41:46Z",
    "stars": 111,
    "versaoPadrao": "v2.3.1",
    "tags": [
      "PS1",
      "Capcom",
      "Survival Horror",
      "Nemesis",
      "Jill Valentine"
    ]
  },
  {
    "id": "crash-bandicoot-2-recomp",
    "nome": "Crash Bandicoot 2: Cortex Strikes Back",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCUS-94154",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Zumbo06/Crash2Recomp",
    "repoUrl": "https://github.com/Zumbo06/Crash2Recomp",
    "descricao": "Port nativo de Crash Bandicoot 2 via recompilação estática do binário de PS1 para código C nativo no Windows, com 60 FPS e widescreen.",
    "termoBuscaCapa": "Crash_Bandicoot_2:_Cortex_Strikes_Back",
    "capaManual": null,
    "dataAtualizacao": "2026-10-08T15:30:00Z",
    "stars": 112,
    "versaoPadrao": "v0.9.6",
    "tags": [
      "PS1",
      "Naughty Dog",
      "Crash Bandicoot",
      "Platformer",
      "60 FPS"
    ]
  },
  {
    "id": "ape-escape-recomp",
    "nome": "Ape Escape (PS1 Recomp)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCUS-94423",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mstan/ApeEscapeRecomp",
    "repoUrl": "https://github.com/mstan/ApeEscapeRecomp",
    "descricao": "Port nativo para PC de Ape Escape com suporte completo a controles modernos de duplo analógico, taxas de FPS desbloqueadas e renderizador HD.",
    "termoBuscaCapa": "Ape_Escape_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T03:49:26Z",
    "stars": 116,
    "versaoPadrao": "v0.6.0",
    "tags": [
      "PS1",
      "Sony",
      "DualShock",
      "Ape Escape",
      "Platformer"
    ]
  },
  {
    "id": "vandal-hearts-pc",
    "nome": "Vandal Hearts (PS1 PC Port)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00447",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "HalmyLyseas/VandalHearts-PcPort",
    "repoUrl": "https://github.com/HalmyLyseas/VandalHearts-PcPort",
    "descricao": "Port nativo para PC do consagrado RPG tático Vandal Hearts (PS1) construído através de engenharia reversa com correspondência binária exata.",
    "termoBuscaCapa": "Vandal_Hearts",
    "capaManual": null,
    "dataAtualizacao": "2026-08-31T01:08:42Z",
    "stars": 73,
    "versaoPadrao": "v2.1.0",
    "tags": [
      "PS1",
      "Konami",
      "Tactical RPG",
      "Decompilation",
      "Byte-Exact"
    ]
  },
  {
    "id": "gta-lcs-recomp",
    "nome": "Grand Theft Auto: Liberty City Stories (LCS Recomp)",
    "console": "PSP",
    "consoleNome": "PSP / PS2",
    "codigoJogo": "ULUS-10041",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "elmasas/lcs-recomp",
    "repoUrl": "https://github.com/elmasas/lcs-recomp",
    "descricao": "Recompilação estática de GTA: Liberty City Stories para PC com controles modernos de mouse e teclado, mira livre, 60+ FPS e texturas HD.",
    "termoBuscaCapa": "Grand_Theft_Auto:_Liberty_City_Stories",
    "capaManual": null,
    "dataAtualizacao": "2026-10-09T07:46:51Z",
    "stars": 326,
    "versaoPadrao": "v0.1.7",
    "tags": [
      "PSP",
      "PS2",
      "Rockstar Games",
      "GTA",
      "Open World",
      "60 FPS"
    ]
  },
  {
    "id": "sonic-unleashed-recomp",
    "nome": "Sonic Unleashed (Unleashed Recompiled)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "53450812",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "hedge-dev/UnleashedRecomp",
    "repoUrl": "https://github.com/hedge-dev/UnleashedRecomp",
    "descricao": "Recompilação estática fenomenal de Sonic Unleashed (Xbox 360) para PC via XenonRecomp: altas taxas de quadros, suporte ultrawide e mods.",
    "termoBuscaCapa": "Sonic_Unleashed",
    "capaManual": null,
    "dataAtualizacao": "2026-10-16T15:00:00Z",
    "stars": 5523,
    "versaoPadrao": "v1.0.3",
    "tags": [
      "Xbox 360",
      "Sega",
      "Sonic",
      "XenonRecomp",
      "Hedgehog Engine",
      "Ultrawide"
    ]
  },
  {
    "id": "skate-3-recomp",
    "nome": "Skate 3 (PC Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "EA-SKATE3",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mchughalex/skate3recomp",
    "repoUrl": "https://github.com/mchughalex/skate3recomp",
    "descricao": "Port nativo de Skate 3 do Xbox 360 para PC com taxas de quadros desbloqueadas, compatibilidade total com controles e física original.",
    "termoBuscaCapa": "Skate_3",
    "capaManual": null,
    "dataAtualizacao": "2026-12-08T22:03:06Z",
    "stars": 1916,
    "versaoPadrao": "v2.1.1",
    "tags": [
      "Xbox 360",
      "EA",
      "Skate",
      "Physics",
      "XenonRecomp"
    ]
  },
  {
    "id": "gears-judgment-recomp",
    "nome": "Gears of War: Judgment (PC Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "4D530A26",
    "status": "Jogável (Campanha)",
    "statusTipo": "jogavel",
    "repo": "OverkillLabs3/gears-judgement-recomp",
    "repoUrl": "https://github.com/OverkillLabs3/gears-judgement-recomp",
    "descricao": "Port nativo para Windows de Gears of War: Judgment reconstruído via ReXGlue SDK, com suporte a mira nativa de mouse, taxa de quadros desbloqueada e FSR.",
    "termoBuscaCapa": "Gears_of_War:_Judgment",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T13:23:29Z",
    "stars": 181,
    "versaoPadrao": "v0.3.0",
    "tags": [
      "Xbox 360",
      "Epic Games",
      "Shooter",
      "Mouse Nativo",
      "ReXGlue"
    ]
  },
  {
    "id": "forza-horizon-recomp",
    "nome": "Forza Horizon (PC Recomp / ShiftGlue)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "MS-FH1",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "arcanite24/pinyon-shift",
    "repoUrl": "https://github.com/arcanite24/pinyon-shift",
    "descricao": "Port nativo de Forza Horizon (Xbox 360) para PC via recompilação estática de instruções PowerPC para x86-64 com renderizador nativo Vulkan.",
    "termoBuscaCapa": "Forza_Horizon",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T06:51:39Z",
    "stars": 1145,
    "versaoPadrao": "v1.0.0-rc1",
    "tags": [
      "Xbox 360",
      "Turn 10",
      "Playground Games",
      "Racing",
      "Vulkan"
    ]
  },
  {
    "id": "dantes-inferno-recomp",
    "nome": "Dante's Inferno (Hells Gate Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "EA-DANTE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "florinp93/hells-gate-recomp",
    "repoUrl": "https://github.com/florinp93/hells-gate-recomp",
    "descricao": "Port nativo para PC de Dante’s Inferno via recompilação estática do Xbox 360 com 60 FPS estáveis, altas resoluções e suporte a teclado e controle.",
    "termoBuscaCapa": "Dante's_Inferno_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T21:20:29Z",
    "stars": 1063,
    "versaoPadrao": "v0.8.9-beta",
    "tags": [
      "Xbox 360",
      "EA",
      "Visceral Games",
      "Hack and Slash",
      "Dante"
    ]
  },
  {
    "id": "fable-2-recomp",
    "nome": "Fable II (PC Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "MS-FABLE2",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "himdo/Fable-2-Recomp",
    "repoUrl": "https://github.com/himdo/Fable-2-Recomp",
    "descricao": "O tão sonhado port nativo de Fable II para PC, que nunca foi lançado pela Microsoft, agora recompilado e rodando nativamente em 60 FPS no Windows.",
    "termoBuscaCapa": "Fable_II",
    "capaManual": null,
    "dataAtualizacao": "2026-12-17T18:41:04Z",
    "stars": 826,
    "versaoPadrao": "1.7.0",
    "tags": [
      "Xbox 360",
      "Lionhead",
      "Peter Molyneux",
      "RPG",
      "Exclusivo PC"
    ]
  },
  {
    "id": "the-darkness-recomp",
    "nome": "The Darkness (PC Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "545407EE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "portingpete/The-Darkness-Recomp",
    "repoUrl": "https://github.com/portingpete/The-Darkness-Recomp",
    "descricao": "Port nativo para PC de The Darkness (2007) da Starbreeze com renderizador Direct3D 11, mira nativa com mouse e framerate desbloqueado.",
    "termoBuscaCapa": "The_Darkness_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T21:02:53Z",
    "stars": 469,
    "versaoPadrao": "v0.1.12",
    "tags": [
      "Xbox 360",
      "2K",
      "Starbreeze",
      "FPS",
      "Jackie Estacado"
    ]
  },
  {
    "id": "crackdown-recomp",
    "nome": "Crackdown 1 (PC Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "4D5307DC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "saulob/crackdown-xbox360-recompiled",
    "repoUrl": "https://github.com/saulob/crackdown-xbox360-recompiled",
    "descricao": "Port nativo de Crackdown (2007) do Xbox 360 para PC com taxas de quadros desbloqueadas, suporte a monitores ultrawide e instalador de assets integrado.",
    "termoBuscaCapa": "Crackdown_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-20T21:54:14Z",
    "stars": 188,
    "versaoPadrao": "v1.1.0",
    "tags": [
      "Xbox 360",
      "Microsoft",
      "Realtime Worlds",
      "Open World",
      "XBOX360",
      "AutoDiscover",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "blue-dragon-recomp",
    "nome": "Blue Dragon (ReBlue PC)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "4D5307DE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "zolaware/reblue",
    "repoUrl": "https://github.com/zolaware/reblue",
    "descricao": "Recompilação estática do JRPG Blue Dragon de Hironobu Sakaguchi e Akira Toriyama para Windows com framerate em 60 FPS e texturas aprimoradas.",
    "termoBuscaCapa": "Blue_Dragon_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T01:48:18Z",
    "stars": 985,
    "versaoPadrao": "nightly-v1.7.0-d09fe6207-sf6685933",
    "tags": [
      "Xbox 360",
      "Mistwalker",
      "Akira Toriyama",
      "JRPG",
      "Nobuo Uematsu"
    ]
  },
  {
    "id": "burnout-revenge-recomp",
    "nome": "Burnout Revenge (Xerenge Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "454107DC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "shipa-2/Xerenge",
    "repoUrl": "https://github.com/shipa-2/Xerenge",
    "descricao": "Port nativo para PC de Burnout Revenge do Xbox 360 com 60/120 FPS, suporte a resolução 4K e renderizador Vulkan.",
    "termoBuscaCapa": "Burnout_Revenge",
    "capaManual": null,
    "dataAtualizacao": "2026-11-23T17:48:22Z",
    "stars": 426,
    "versaoPadrao": "v0.4.19",
    "tags": [
      "Xbox 360",
      "EA",
      "Criterion",
      "Burnout",
      "Racing"
    ]
  },
  {
    "id": "lost-odyssey-recomp",
    "nome": "Lost Odyssey (PC Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-LOSTOD",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "freefrank/LostOdysseyRecomp",
    "repoUrl": "https://github.com/freefrank/LostOdysseyRecomp",
    "descricao": "Port nativo experimental do renomado JRPG Lost Odyssey de Hironobu Sakaguchi para PC via recompilação estática PowerPC para C++.",
    "termoBuscaCapa": "Lost_Odyssey",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T10:44:46Z",
    "stars": 1146,
    "versaoPadrao": "v1.2.8",
    "tags": [
      "Xbox 360",
      "Mistwalker",
      "JRPG",
      "Sakaguchi",
      "Nobuo Uematsu"
    ]
  },
  {
    "id": "silent-hill-downpour-recomp",
    "nome": "Silent Hill: Downpour (Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-SHDP",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "LittleBitUA/DownpourRecomp",
    "repoUrl": "https://github.com/LittleBitUA/DownpourRecomp",
    "descricao": "Port nativo para Windows de Silent Hill: Downpour através da recompilação estática do binário de Xbox 360, permitindo 60 FPS desbloqueados.",
    "termoBuscaCapa": "Silent_Hill:_Downpour",
    "capaManual": null,
    "dataAtualizacao": "2026-10-17T08:20:00Z",
    "stars": 390,
    "versaoPadrao": "v1.1.8",
    "tags": [
      "Xbox 360",
      "Konami",
      "Silent Hill",
      "Horror",
      "60 FPS"
    ]
  },
  {
    "id": "tony-hawks-project-8-recomp",
    "nome": "Tony Hawk's Project 8 (PC Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-THP8",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "theokyr/Project8Native",
    "repoUrl": "https://github.com/theokyr/Project8Native",
    "descricao": "Port nativo para PC de Tony Hawk’s Project 8 reconstruído via recompilação estática do binário de Xbox 360 com suporte a altas resoluções.",
    "termoBuscaCapa": "Tony_Hawk's_Project_8",
    "capaManual": null,
    "dataAtualizacao": "2026-12-18T16:04:55Z",
    "stars": 72,
    "versaoPadrao": "v1.0.1",
    "tags": [
      "Xbox 360",
      "Neversoft",
      "Activision",
      "Skate",
      "Recompilação"
    ]
  },
  {
    "id": "ninja-gaiden-black-recomp",
    "nome": "Ninja Gaiden Black (Xbox Recomp)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "MS-NGB",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "gamboozino/ngbrecomp",
    "repoUrl": "https://github.com/gamboozino/ngbrecomp",
    "descricao": "Port nativo para PC de Ninja Gaiden Black do primeiro Xbox através de recompilação estática com renderizador moderno em Vulkan.",
    "termoBuscaCapa": "Ninja_Gaiden_Black",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T14:00:52Z",
    "stars": 481,
    "versaoPadrao": "v1.2.6",
    "tags": [
      "Xbox",
      "Team Ninja",
      "Koei Tecmo",
      "Vulkan",
      "Static Recomp"
    ]
  },
  {
    "id": "burnout-3-takedawn",
    "nome": "Burnout 3: Takedown (TakeDawn)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "EA-B3TD",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "xenophobentx/takedawn",
    "repoUrl": "https://github.com/xenophobentx/takedawn",
    "descricao": "Port nativo de Burnout 3: Takedown via recompilação estática rodando diretamente em Windows e Steam Deck com suporte a trilha sonora personalizada.",
    "termoBuscaCapa": "Burnout_3:_Takedown",
    "capaManual": null,
    "dataAtualizacao": "2026-11-06T06:16:59Z",
    "stars": 740,
    "versaoPadrao": "v0.3.1",
    "tags": [
      "Xbox",
      "PS2",
      "EA",
      "Criterion",
      "Racing",
      "Recompilação"
    ]
  },
  {
    "id": "black-fps-pc",
    "nome": "BLACK PC Native Port",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "EA-BLACK",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Spark198rus/black-pc",
    "repoUrl": "https://github.com/Spark198rus/black-pc",
    "descricao": "Port nativo do cultuado shooter tático BLACK da Criterion Games, rodando código original diretamente no PC com suporte a mouse e teclado.",
    "termoBuscaCapa": "Black_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-14T12:52:13Z",
    "stars": 415,
    "versaoPadrao": "v0.4.0",
    "tags": [
      "Xbox",
      "PS2",
      "Criterion",
      "FPS",
      "Mouse & Keyboard"
    ]
  },
  {
    "id": "jet-set-radio-future-recomp",
    "nome": "Jet Set Radio Future (JSRF Unleashed)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "SEGA-JSRF",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "JuMatt/JetSetRadioFuture-Unleashed",
    "repoUrl": "https://github.com/JuMatt/JetSetRadioFuture-Unleashed",
    "descricao": "Port nativo para PC de Jet Set Radio Future do Xbox com 60 FPS, suporte a teclado e mouse e áudio de alta resolução.",
    "termoBuscaCapa": "Jet_Set_Radio_Future",
    "capaManual": null,
    "dataAtualizacao": "2026-12-14T17:05:44Z",
    "stars": 369,
    "versaoPadrao": "v0.6.11",
    "tags": [
      "Xbox",
      "Sega",
      "Smilebit",
      "Cel-Shading",
      "Skate"
    ]
  },
  {
    "id": "defjamffny-pc",
    "nome": "Def Jam: Fight for NY",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "45410065",
    "status": "Port Nativo PC",
    "statusTipo": "playable",
    "repo": "vyanhursky/DefJamFFNY-recomp",
    "repoUrl": "https://github.com/vyanhursky/DefJamFFNY-recomp",
    "descricao": "Def Jam: Fight for NY PC port — static recompilation of the original Xbox game for native Windows and macOS (Direct3D 11 / Vulkan). Bring your own game dump.",
    "termoBuscaCapa": "Def_Jam:_Fight_for_NY",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T16:53:06Z",
    "stars": 334,
    "versaoPadrao": "v1.4.1-beta.1",
    "tags": [
      "XBOX",
      "AutoDiscover",
      "Python",
      "Port Nativo"
    ]
  },
  {
    "id": "midnight-club-la-recomp",
    "nome": "Midnight Club: Los Angeles (PC Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "RS-MCLA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "holdmysocks/mcla-recomp",
    "repoUrl": "https://github.com/holdmysocks/mcla-recomp",
    "descricao": "Port nativo para PC de Midnight Club: LA (Xbox 360) com taxas de quadros desbloqueadas, suporte a monitores ultrawide e carregamento ultrarrápido.",
    "termoBuscaCapa": "Midnight_Club:_Los_Angeles",
    "capaManual": null,
    "dataAtualizacao": "2026-10-29T15:55:01Z",
    "stars": 261,
    "versaoPadrao": "v1.0.14",
    "tags": [
      "Xbox 360",
      "Rockstar Games",
      "Racing",
      "Los Angeles",
      "Open World"
    ]
  },
  {
    "id": "zelda-twilight-princess-dusklight",
    "nome": "The Legend of Zelda: Twilight Princess (Dusklight)",
    "console": "Nintendo",
    "consoleNome": "GameCube / Wii",
    "codigoJogo": "DOL-GZ2E",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TwilitRealm/dusklight",
    "repoUrl": "https://github.com/TwilitRealm/dusklight",
    "descricao": "Port nativo monumental para PC de The Legend of Zelda: Twilight Princess com suporte a 60 FPS, renderizador Vulkan moderno e suporte a texturas HD.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_Twilight_Princess",
    "capaManual": null,
    "dataAtualizacao": "2026-12-18T00:11:13Z",
    "stars": 6780,
    "versaoPadrao": "v2.0.4",
    "tags": [
      "GameCube",
      "Nintendo",
      "Zelda",
      "Twilight Princess",
      "Vulkan",
      "60 FPS"
    ]
  },
  {
    "id": "zelda-wind-waker-hd-pc",
    "nome": "The Legend of Zelda: The Wind Waker HD (Recomp)",
    "console": "Nintendo",
    "consoleNome": "Wii U / GameCube",
    "codigoJogo": "WUP-P-BCZE",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "ZeldaWWHDRecomp/ZeldaWWHDRecomp",
    "repoUrl": "https://github.com/ZeldaWWHDRecomp/ZeldaWWHDRecomp",
    "descricao": "Recompilação estática nativa de The Wind Waker HD para PC (Windows e Linux) com suporte a 4K, 60+ FPS nativo e renderizador Vulkan.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_The_Wind_Waker_HD",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T03:57:56Z",
    "stars": 2128,
    "versaoPadrao": "devel-build",
    "tags": [
      "Nintendo",
      "Zelda",
      "Wind Waker",
      "Wii U",
      "Vulkan",
      "60 FPS"
    ]
  },
  {
    "id": "zelda-64-recompiled",
    "nome": "The Legend of Zelda: Majora's Mask (Recompiled)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NZSE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Zelda64Recomp/Zelda64Recomp",
    "repoUrl": "https://github.com/Zelda64Recomp/Zelda64Recomp",
    "descricao": "Recompilação estática nativa para PC de Majora’s Mask com RT64 (Ray Tracing), suporte a monitores ultrawide, altas taxas de FPS e mods.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_Majora's_Mask",
    "capaManual": null,
    "dataAtualizacao": "2026-10-16T23:53:00Z",
    "stars": 7855,
    "versaoPadrao": "v1.2.2",
    "tags": [
      "N64",
      "Nintendo",
      "Zelda",
      "Recompilação",
      "Ray Tracing",
      "60+ FPS"
    ]
  },
  {
    "id": "ship-of-harkinian",
    "nome": "The Legend of Zelda: Ocarina of Time (Ship of Harkinian)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-CZLE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "HarbourMasters/Shipwright",
    "repoUrl": "https://github.com/HarbourMasters/Shipwright",
    "descricao": "Port nativo em C de Ocarina of Time para PC com 60+ FPS, suporte ultrawide, câmera livre em terceira pessoa, giroscópio e texturas HD.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_Ocarina_of_Time",
    "capaManual": null,
    "dataAtualizacao": "2026-12-19T22:06:39Z",
    "stars": 6305,
    "versaoPadrao": "9.3.3",
    "tags": [
      "N64",
      "Nintendo",
      "Zelda",
      "Shipwright",
      "Widescreen",
      "HD Textures"
    ]
  },
  {
    "id": "2-ship-2-harkinian",
    "nome": "The Legend of Zelda: Majora's Mask (2 Ship 2 Harkinian)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NZSE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "2ship2harkinian/2ship2harkinian",
    "repoUrl": "https://github.com/2ship2harkinian/2ship2harkinian",
    "descricao": "Port nativo completo de Majora’s Mask da equipe Harbour Masters com renderizador moderno, melhorias de qualidade de vida e suporte nativo a controles.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_Majora's_Mask",
    "capaManual": null,
    "dataAtualizacao": "2026-08-25T17:54:43Z",
    "stars": 2617,
    "versaoPadrao": "5.0.1",
    "tags": [
      "N64",
      "Nintendo",
      "Zelda",
      "Majora",
      "Ship of Harkinian"
    ]
  },
  {
    "id": "banjo-recomp-n64",
    "nome": "Banjo-Kazooie (BanjoRecomp PC)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NBKE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "BanjoRecomp/BanjoRecomp",
    "repoUrl": "https://github.com/BanjoRecomp/BanjoRecomp",
    "descricao": "Recompilação estática de Banjo-Kazooie para Windows, Linux e macOS com widescreen, suporte a taxas de 144+ FPS e gerenciador de mods Thunderstore.",
    "termoBuscaCapa": "Banjo-Kazooie_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-09-25T14:00:00Z",
    "stars": 2182,
    "versaoPadrao": "v1.0.2",
    "tags": [
      "N64",
      "Rare",
      "Banjo",
      "Platformer",
      "Thunderstore"
    ]
  },
  {
    "id": "mario-kart-64-spaghettikart",
    "nome": "Mario Kart 64 (SpaghettiKart PC)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NKTE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "HarbourMasters/SpaghettiKart",
    "repoUrl": "https://github.com/HarbourMasters/SpaghettiKart",
    "descricao": "Port nativo de Mario Kart 64 da equipe Harbour Masters: renderizador HD, pistas customizadas, suporte a multiplayer ampliado e suporte a volantes e controles.",
    "termoBuscaCapa": "Mario_Kart_64",
    "capaManual": null,
    "dataAtualizacao": "2026-02-25T02:26:04Z",
    "stars": 2534,
    "versaoPadrao": "1.0.0",
    "tags": [
      "N64",
      "Nintendo",
      "Mario Kart",
      "Harbour Masters",
      "Kart Racing"
    ]
  },
  {
    "id": "star-fox-64-starship",
    "nome": "Star Fox 64 (Starship PC Port)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NFXE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "HarbourMasters/Starship",
    "repoUrl": "https://github.com/HarbourMasters/Starship",
    "descricao": "Port nativo de Star Fox 64 para PC com 60 FPS nativo, mira de mouse, áudio surround e texturas de alta definição.",
    "termoBuscaCapa": "Star_Fox_64",
    "capaManual": null,
    "dataAtualizacao": "2026-10-16T11:00:00Z",
    "stars": 2180,
    "versaoPadrao": "v2.0.0",
    "tags": [
      "N64",
      "Nintendo",
      "Fox McCloud",
      "Arwing",
      "60 FPS"
    ]
  },
  {
    "id": "finesthourremastered-pc",
    "nome": "Call of Duty: Finest Hour (Remastered)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4156002A",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "crazyriddler/FinestHourRemastered",
    "repoUrl": "https://github.com/crazyriddler/FinestHourRemastered",
    "descricao": "Recompilação estática nativa para PC de Call of Duty: Finest Hour (Xbox) em Direct3D 12 com suporte a mouse e teclado, até 360 FPS, widescreen e gráficos remasterizados opcionais.",
    "termoBuscaCapa": "Call_of_Duty:_Finest_Hour",
    "capaManual": null,
    "dataAtualizacao": "2026-11-04T00:44:44Z",
    "stars": 219,
    "versaoPadrao": "update",
    "tags": [
      "XBOX",
      "Recomp",
      "Binário Disponível",
      "Spark Unlimited",
      "Activision",
      "FPS",
      "Direct3D 12",
      "C++"
    ]
  },
  {
    "id": "super-mario-64-pc",
    "nome": "Super Mario 64 (sm64ex)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NSME",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "sm64pc/sm64ex",
    "repoUrl": "https://github.com/sm64pc/sm64ex",
    "descricao": "Port nativo de Super Mario 64 em C com renderizador DirectX/OpenGL, câmera analógica livre, suporte a 60/120 FPS e compatível com pacotes Render96.",
    "termoBuscaCapa": "Super_Mario_64",
    "capaManual": null,
    "dataAtualizacao": "2026-10-16T09:35:00Z",
    "stars": 1898,
    "versaoPadrao": "v1.0.0-nightly",
    "tags": [
      "N64",
      "Nintendo",
      "Mario",
      "sm64ex",
      "60 FPS",
      "Render96"
    ]
  },
  {
    "id": "sm64-coop-dx",
    "nome": "Super Mario 64 Co-op Deluxe (sm64coopdx)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NSME",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "coop-deluxe/sm64coopdx",
    "repoUrl": "https://github.com/coop-deluxe/sm64coopdx",
    "descricao": "Port de Super Mario 64 com modo cooperativo online integrado para até 16 jogadores simultâneos, suporte a scripts Lua e DynOS.",
    "termoBuscaCapa": "Super_Mario_64",
    "capaManual": null,
    "dataAtualizacao": "2026-10-16T18:00:00Z",
    "stars": 1628,
    "versaoPadrao": "v1.5.1",
    "tags": [
      "N64",
      "Mario",
      "Online Co-op",
      "Multiplayer",
      "Lua"
    ]
  },
  {
    "id": "perfect-dark-pc",
    "nome": "Perfect Dark PC Port",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NPDE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "perfect-dark-pc-port/perfect_dark",
    "repoUrl": "https://github.com/perfect-dark-pc-port/perfect_dark",
    "descricao": "Port nativo para PC de Perfect Dark da Rare com suporte a mouse e teclado nativos, 60+ FPS, FOV customizável e multiplayer split-screen.",
    "termoBuscaCapa": "Perfect_Dark",
    "capaManual": null,
    "dataAtualizacao": "2024-05-14T09:41:23Z",
    "stars": 2146,
    "versaoPadrao": "ci-dev-build",
    "tags": [
      "N64",
      "Rare",
      "FPS",
      "Mouse Aim",
      "Splitscreen",
      "60 FPS"
    ]
  },
  {
    "id": "conker-recompiled",
    "nome": "Conker's Bad Fur Day (conker64-recompiled)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NFUE",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Conker64Recomp/conker64-recompiled",
    "repoUrl": "https://github.com/Conker64Recomp/conker64-recompiled",
    "descricao": "Port nativo de Conker's Bad Fur Day (N64) via Static MIPS Recompilation com renderização SDL2, áudio original e suporte a widescreen panorâmico.",
    "termoBuscaCapa": "Conker's_Bad_Fur_Day",
    "capaManual": null,
    "dataAtualizacao": "2026-08-27T21:23:42Z",
    "stars": 45,
    "versaoPadrao": "v0.1.0-beta",
    "tags": [
      "N64",
      "Rare",
      "Conker",
      "Recompilação",
      "Widescreen"
    ]
  },
  {
    "id": "donkey-kong-64-recomp",
    "nome": "Donkey Kong 64 (DK64 Recompiled)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NDOE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Rainchus/Donkey-Kong-64-Recompiled",
    "repoUrl": "https://github.com/Rainchus/Donkey-Kong-64-Recompiled",
    "descricao": "Recompilação estática de Donkey Kong 64 para PC com remoção de travamentos do Expansion Pak original, widescreen e 60 FPS.",
    "termoBuscaCapa": "Donkey_Kong_64",
    "capaManual": null,
    "dataAtualizacao": "2026-09-30T17:00:00Z",
    "stars": 625,
    "versaoPadrao": "v1.0.3",
    "tags": [
      "N64",
      "Rare",
      "Donkey Kong",
      "Expansion Pak",
      "60 FPS"
    ]
  },
  {
    "id": "diddy-kong-racing-recomp",
    "nome": "Diddy Kong Racing (DKR-R Recompiled)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NDKE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ThatGuyMcd/DKR-R",
    "repoUrl": "https://github.com/ThatGuyMcd/DKR-R",
    "descricao": "Port nativo de Diddy Kong Racing com suporte a altas taxas de atualização, texturas de alta definição e controles modernos.",
    "termoBuscaCapa": "Diddy_Kong_Racing",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T03:48:20Z",
    "stars": 323,
    "versaoPadrao": "Version1.0.30",
    "tags": [
      "N64",
      "Rare",
      "Diddy Kong",
      "Racing",
      "Hovercraft"
    ]
  },
  {
    "id": "zelda-alttp-zelda3",
    "nome": "The Legend of Zelda: A Link to the Past (zelda3)",
    "console": "Nintendo",
    "consoleNome": "Super Nintendo (SNES)",
    "codigoJogo": "SHVC-ZL",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "snesrev/zelda3",
    "repoUrl": "https://github.com/snesrev/zelda3",
    "descricao": "Reimplementação nativa em C de A Link to the Past com suporte a monitores widescreen de até 21:9, shaders de pixel e áudio MSU-1 orquestrado.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_A_Link_to_the_Past",
    "capaManual": null,
    "dataAtualizacao": "2023-08-17T01:18:40Z",
    "stars": 5113,
    "versaoPadrao": "v0.3",
    "tags": [
      "SNES",
      "Nintendo",
      "Zelda",
      "Link",
      "Widescreen 16:9",
      "MSU-1"
    ]
  },
  {
    "id": "goldeneye-007-metal",
    "nome": "GoldenEye 007 (goldeneye-metal PC)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NGEE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ysrdevs/goldeneye-metal",
    "repoUrl": "https://github.com/ysrdevs/goldeneye-metal",
    "descricao": "Port nativo de GoldenEye 007 com suporte nativo a mouse e teclado (mira fluida de PC), 60 FPS e suporte a telas modernas.",
    "termoBuscaCapa": "GoldenEye_007_(1997_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-09T16:00:00Z",
    "stars": 94,
    "versaoPadrao": "v0.5.1",
    "tags": [
      "N64",
      "Rare",
      "James Bond",
      "FPS",
      "Mouse Aim"
    ]
  },
  {
    "id": "sonic-mania-decomp",
    "nome": "Sonic Mania (Native PC Decompilation)",
    "console": "Outros",
    "consoleNome": "Retro Engine (RSDKv5)",
    "codigoJogo": "RSDKv5",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "RSDKModding/Sonic-Mania-Decompilation",
    "repoUrl": "https://github.com/RSDKModding/Sonic-Mania-Decompilation",
    "descricao": "Descompilação completa de Sonic Mania para PC com desempenho nativo ultra suave a 144+ FPS, suporte completo a mods e sem DRM.",
    "termoBuscaCapa": "Sonic_Mania",
    "capaManual": null,
    "dataAtualizacao": "2026-10-15T10:00:00Z",
    "stars": 865,
    "versaoPadrao": "v1.1.1",
    "tags": [
      "Sega",
      "Sonic",
      "Christian Whitehead",
      "Retro Engine",
      "144 FPS",
      "Switch",
      "Sonic Mania",
      "Plataforma",
      "Nativo"
    ]
  },
  {
    "id": "sonic-1-2-decompilation",
    "nome": "Sonic the Hedgehog 1 & 2 (2013 Decomp)",
    "console": "Outros",
    "consoleNome": "Retro Engine (RSDKv4)",
    "codigoJogo": "RSDKv4",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "RSDKModding/RSDKv4-Decompilation",
    "repoUrl": "https://github.com/RSDKModding/RSDKv4-Decompilation",
    "descricao": "Descompilação completa dos remakes de Sonic 1 e Sonic 2 da Retro Engine rodando nativamente no PC em 60/120 FPS com mods e widescreen.",
    "termoBuscaCapa": "Sonic_the_Hedgehog_(1991_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2025-11-02T00:48:00Z",
    "stars": 1179,
    "versaoPadrao": "1.3.3",
    "tags": [
      "Sega",
      "Sonic",
      "Christian Whitehead",
      "Retro Engine",
      "120 FPS"
    ]
  },
  {
    "id": "sonic-cd-decompilation",
    "nome": "Sonic the Hedgehog CD (2011 Decomp)",
    "console": "Outros",
    "consoleNome": "Retro Engine (RSDKv3)",
    "codigoJogo": "RSDKv3",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "RSDKModding/RSDKv3-Decompilation",
    "repoUrl": "https://github.com/RSDKModding/RSDKv3-Decompilation",
    "descricao": "Descompilação completa da versão remasterizada de 2011 de Sonic CD para PC com Tails jogável, trilhas sonora americana e japonesa e física impecável.",
    "termoBuscaCapa": "Sonic_the_Hedgehog_CD",
    "capaManual": null,
    "dataAtualizacao": "2025-11-02T00:12:09Z",
    "stars": 739,
    "versaoPadrao": "1.3.3",
    "tags": [
      "Sega",
      "Sonic",
      "Sonic CD",
      "Retro Engine",
      "Soundtrack US/JP"
    ]
  },
  {
    "id": "cps2-recomp-arcade",
    "nome": "CPS-2 Recomp (Street Fighter Alpha 2)",
    "console": "Outros",
    "consoleNome": "Capcom CPS-2 Arcade",
    "codigoJogo": "CPS2-SFA2",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "tmcleroy/cps2recomp",
    "repoUrl": "https://github.com/tmcleroy/cps2recomp",
    "descricao": "Ports nativos via recompilação estática de clássicos de luta e arcade da placa Capcom CPS-2 com baixa latência de entrada e renderizador moderno.",
    "termoBuscaCapa": "Street_Fighter_Alpha_2",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T01:16:59Z",
    "stars": 412,
    "versaoPadrao": "v2.9.0",
    "tags": [
      "Arcade",
      "Capcom",
      "Street Fighter",
      "CPS-2",
      "Fighting"
    ]
  },
  {
    "id": "frankhun88453-cod3recomp",
    "nome": "Call of Duty 3",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-COD3",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "FrankHUN88453/CoD3Recomp",
    "repoUrl": "https://github.com/FrankHUN88453/CoD3Recomp",
    "descricao": "Port nativo por recompilação de Call of Duty 3, o clássico da Segunda Guerra da Treyarch nunca antes lançado para PC.",
    "termoBuscaCapa": "Call_of_Duty_3",
    "capaManual": null,
    "dataAtualizacao": "2026-10-21T10:09:04Z",
    "stars": 464,
    "versaoPadrao": "v0.5.0",
    "tags": [
      "Xbox 360",
      "Treyarch",
      "FPS",
      "Segunda Guerra",
      "XenonRecomp"
    ]
  },
  {
    "id": "paulcombal-mw2-recompiled",
    "nome": "Call of Duty: Modern Warfare 2 (Xbox 360 Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-MW2",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "PaulCombal/mw2-recompiled",
    "repoUrl": "https://github.com/PaulCombal/mw2-recompiled",
    "descricao": "Recompilação estática do binário do Xbox 360 de MW2 para Windows com suporte a resoluções widescreen e framerate desbloqueado.",
    "termoBuscaCapa": "Call_of_Duty:_Modern_Warfare_2",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T18:22:15Z",
    "stars": 257,
    "versaoPadrao": "v0.11.1",
    "tags": [
      "Xbox 360",
      "Infinity Ward",
      "FPS",
      "XenonRecomp"
    ]
  },
  {
    "id": "faligame-lost-odyssey-hd-remaster",
    "nome": "Lost Odyssey HD Remaster (PC)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-LO-HD",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "faligame/lost-odyssey-hd-remaster",
    "repoUrl": "https://github.com/faligame/lost-odyssey-hd-remaster",
    "descricao": "Edição aprimorada de Lost Odyssey portada via recompilação com suporte a texturas HD, 60 FPS e correções de áudio.",
    "termoBuscaCapa": "Lost_Odyssey",
    "capaManual": null,
    "dataAtualizacao": "2026-10-13T18:10:41Z",
    "stars": 81,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "Xbox 360",
      "JRPG",
      "HD Textures",
      "60 FPS",
      "XenonRecomp"
    ]
  },
  {
    "id": "medal-of-honor-psx-recomp-pc",
    "nome": "Medal of Honor (1999)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00974",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "FractalEngineer/Medal-Of-Honor-PSX-Recomp",
    "repoUrl": "https://github.com/FractalEngineer/Medal-Of-Honor-PSX-Recomp",
    "descricao": "Recompilação estática nativa para PC de Medal of Honor (PS1) com suporte a controles modernos, modo tela plana e Realidade Virtual (OpenXR).",
    "termoBuscaCapa": "Medal_of_Honor_(1999_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-09T00:04:07Z",
    "stars": 68,
    "versaoPadrao": "v0.1.7",
    "tags": [
      "PS1",
      "Recomp",
      "Binário Disponível",
      "DreamWorks Interactive",
      "EA",
      "FPS",
      "VR / OpenXR",
      "C"
    ]
  },
  {
    "id": "openmohaa-pc",
    "nome": "Medal of Honor: Allied Assault (OpenMoHAA)",
    "console": "PC",
    "consoleNome": "PC / Source Port",
    "codigoJogo": "PC-MOHAA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "openmoh/openmohaa",
    "repoUrl": "https://github.com/openmoh/openmohaa",
    "descricao": "Port nativo de código aberto de Medal of Honor: Allied Assault e suas expansões com suporte a altas resoluções, widescreen e taxas de quadros desbloqueadas.",
    "termoBuscaCapa": "Medal_of_Honor:_Allied_Assault",
    "capaManual": null,
    "dataAtualizacao": "2025-08-05T17:01:23Z",
    "stars": 931,
    "versaoPadrao": "v0.82.1",
    "tags": [
      "PC",
      "2015 Inc.",
      "EA",
      "FPS",
      "Source Port",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "wivi514-dead-rising-2-case-zero-xenon-recomp",
    "nome": "Dead Rising 2: Case Zero",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-DR2CZ",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "wivi514/Dead_Rising_2_Case_Zero_Xenon_Recomp",
    "repoUrl": "https://github.com/wivi514/Dead_Rising_2_Case_Zero_Xenon_Recomp",
    "descricao": "Port nativo do prólogo exclusivo de Xbox 360 Dead Rising 2: Case Zero rodando nativamente no Windows.",
    "termoBuscaCapa": "Dead_Rising_2:_Case_Zero",
    "capaManual": null,
    "dataAtualizacao": "2026-10-14T05:12:20Z",
    "stars": 130,
    "versaoPadrao": "v1.1.3",
    "tags": [
      "Xbox 360",
      "Capcom",
      "Zombies",
      "XenonRecomp"
    ]
  },
  {
    "id": "wivi514-dead-rising-2-case-west-xenon-recomp",
    "nome": "Dead Rising 2: Case West",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-DR2CW",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "wivi514/Dead_Rising_2_Case_West_Xenon_Recomp",
    "repoUrl": "https://github.com/wivi514/Dead_Rising_2_Case_West_Xenon_Recomp",
    "descricao": "Port nativo para PC do epílogo exclusivo de Xbox 360 onde Frank West e Chuck Greene se unem.",
    "termoBuscaCapa": "Dead_Rising_2:_Case_West",
    "capaManual": null,
    "dataAtualizacao": "2026-10-14T07:58:21Z",
    "stars": 124,
    "versaoPadrao": "v1.1.2",
    "tags": [
      "Xbox 360",
      "Capcom",
      "Zombies",
      "Co-op",
      "XenonRecomp"
    ]
  },
  {
    "id": "littlebitua-dprecomp",
    "nome": "Deadly Premonition (Xbox 360 Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-DP",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "LittleBitUA/DPRecomp",
    "repoUrl": "https://github.com/LittleBitUA/DPRecomp",
    "descricao": "Port nativo da versão original de Xbox 360 de Deadly Premonition, superando a versão instável original de PC.",
    "termoBuscaCapa": "Deadly_Premonition",
    "capaManual": null,
    "dataAtualizacao": "2026-10-03T19:32:08Z",
    "stars": 208,
    "versaoPadrao": "v2.0.14",
    "tags": [
      "Xbox 360",
      "Swery65",
      "Survival Horror",
      "Cult Classic",
      "XenonRecomp"
    ]
  },
  {
    "id": "birabittoh-nocturnerecomp",
    "nome": "Castlevania: Symphony of the Night (XBLA Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-SOTN",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "birabittoh/NocturneRecomp",
    "repoUrl": "https://github.com/birabittoh/NocturneRecomp",
    "descricao": "Recompilação estática da versão Xbox Live Arcade de Symphony of the Night com filtros de imagem limpos e alta taxa de resposta.",
    "termoBuscaCapa": "Castlevania:_Symphony_of_the_Night",
    "capaManual": null,
    "dataAtualizacao": "2026-11-05T17:38:39Z",
    "stars": 455,
    "versaoPadrao": "v1.5.2",
    "tags": [
      "Xbox 360",
      "Konami",
      "Metroidvania",
      "Alucard",
      "XenonRecomp"
    ]
  },
  {
    "id": "madelrandel-blip-nfsmw-recompiled",
    "nome": "Need for Speed: Most Wanted (Xbox 360 Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-NFSMW",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "madelrandel-blip/NFSMW-Recompiled",
    "repoUrl": "https://github.com/madelrandel-blip/NFSMW-Recompiled",
    "descricao": "A cobiçada versão de Xbox 360 de NFS Most Wanted (2005) com shaders de ponta portada nativamente para PC.",
    "termoBuscaCapa": "Need_for_Speed:_Most_Wanted_(2005_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-28T22:20:44Z",
    "stars": 283,
    "versaoPadrao": "v1.0.2",
    "tags": [
      "Xbox 360",
      "EA Black Box",
      "Racing",
      "XenonRecomp",
      "Visual Effects"
    ]
  },
  {
    "id": "sampreeth004-nfs-carbon-recomp",
    "nome": "Need for Speed: Carbon (Xbox 360 Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-NFSC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Sampreeth004/nfs-carbon-recomp",
    "repoUrl": "https://github.com/Sampreeth004/nfs-carbon-recomp",
    "descricao": "Port nativo por recompilação do clássico NFS Carbon de Xbox 360 com motion blur original e suporte a controles modernos.",
    "termoBuscaCapa": "Need_for_Speed:_Carbon",
    "capaManual": null,
    "dataAtualizacao": "2026-10-08T05:42:47Z",
    "stars": 71,
    "versaoPadrao": "v0.3.12",
    "tags": [
      "Xbox 360",
      "EA Black Box",
      "Racing",
      "Canyon",
      "XenonRecomp"
    ]
  },
  {
    "id": "beatrixzy-pgr4-recomp",
    "nome": "Project Gotham Racing 4",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-PGR4",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "beatrixzy/PGR4-Recomp",
    "repoUrl": "https://github.com/beatrixzy/PGR4-Recomp",
    "descricao": "O auge dos simuladores arcade da Bizarre Creations rodando nativamente no PC com clima dinâmico e suporte a volantes.",
    "termoBuscaCapa": "Project_Gotham_Racing_4",
    "capaManual": null,
    "dataAtualizacao": "2026-11-23T07:39:48Z",
    "stars": 302,
    "versaoPadrao": "v2.0.2",
    "tags": [
      "Xbox 360",
      "Bizarre Creations",
      "Simcade",
      "Weather",
      "XenonRecomp"
    ]
  },
  {
    "id": "sirhalo23-ridgeracer6-recompilation",
    "nome": "Ridge Racer 6",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-RR6",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Sirhalo23/RidgeRacer6-Recompilation",
    "repoUrl": "https://github.com/Sirhalo23/RidgeRacer6-Recompilation",
    "descricao": "Port nativo de Ridge Racer 6 via recompilação estática de Xbox 360 com drift a 60 FPS e trilha sonora impecável.",
    "termoBuscaCapa": "Ridge_Racer_6",
    "capaManual": null,
    "dataAtualizacao": "2026-10-09T18:25:28Z",
    "stars": 139,
    "versaoPadrao": "v0.1.5",
    "tags": [
      "Xbox 360",
      "Bandai Namco",
      "Arcade Drift",
      "XenonRecomp"
    ]
  },
  {
    "id": "genrythefox0-project-2099",
    "nome": "Spider-Man: Edge of Time (Project 2099)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-SM-EOT",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "GenryTheFox0/Project-2099",
    "repoUrl": "https://github.com/GenryTheFox0/Project-2099",
    "descricao": "Port nativo de Spider-Man: Edge of Time (Beenox) com Amazing Spider-Man e Spider-Man 2099 em 60 FPS e suporte 4K.",
    "termoBuscaCapa": "Spider-Man:_Edge_of_Time",
    "capaManual": null,
    "dataAtualizacao": "2026-12-27T17:33:14Z",
    "stars": 103,
    "versaoPadrao": "android-v1.0.0-beta.2",
    "tags": [
      "Xbox 360",
      "Beenox",
      "Spider-Man",
      "Marvel",
      "XenonRecomp"
    ]
  },
  {
    "id": "yestermester-thesimpsonsgamerecomp",
    "nome": "The Simpsons Game",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "45410824",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "YesterMester/TheSimpsonsGameRecomp",
    "repoUrl": "https://github.com/YesterMester/TheSimpsonsGameRecomp",
    "descricao": "Recompilação estática do jogo de 2007 dos Simpsons de Xbox 360 para PC com sátiras à indústria de games e coop.",
    "termoBuscaCapa": "The_Simpsons_Game",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T07:39:23Z",
    "stars": 505,
    "versaoPadrao": "v0.0.7.2",
    "tags": [
      "Xbox 360",
      "EA Games",
      "The Simpsons",
      "Action-Adventure"
    ]
  },
  {
    "id": "solarcookies-tip-recomp",
    "nome": "Viva Piñata: Trouble In Paradise",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-VP-TIP",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "SolarCookies/TiP-Recomp",
    "repoUrl": "https://github.com/SolarCookies/TiP-Recomp",
    "descricao": "Recompilação estática para PC do aclamado simulador da Rare com cores vibrantes e controles fluidos.",
    "termoBuscaCapa": "Viva_Piñata:_Trouble_in_Paradise",
    "capaManual": null,
    "dataAtualizacao": "2026-11-10T04:15:12Z",
    "stars": 291,
    "versaoPadrao": "1.15.0",
    "tags": [
      "Xbox 360",
      "Rare",
      "Simulation",
      "Sandbox",
      "XenonRecomp"
    ]
  },
  {
    "id": "supermedo-wet-recomp",
    "nome": "WET (Xenon Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-WET",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Supermedo/wet-recomp",
    "repoUrl": "https://github.com/Supermedo/wet-recomp",
    "descricao": "Port nativo de WET com Rubi Malone, tiroteios acrobáticos estilo Tarantino em 60+ FPS no Windows.",
    "termoBuscaCapa": "Wet_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-05T20:19:04Z",
    "stars": 124,
    "versaoPadrao": "v0.6.0",
    "tags": [
      "Xbox 360",
      "Bethesda",
      "Action",
      "Acrobatic Shooter",
      "XenonRecomp"
    ]
  },
  {
    "id": "hollywoodakeem-svr07-recomp",
    "nome": "WWE SmackDown vs. Raw 2007",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-SVR07",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "HollywoodAkeem/SVR07-Recomp",
    "repoUrl": "https://github.com/HollywoodAkeem/SVR07-Recomp",
    "descricao": "O venerado clássico de luta livre da THQ/Yuke portado nativamente para PC com controles responsivos e alta fidelidade.",
    "termoBuscaCapa": "WWE_SmackDown_vs._Raw_2007",
    "capaManual": null,
    "dataAtualizacao": "2026-04-24T05:37:53Z",
    "stars": 163,
    "versaoPadrao": "v1.0",
    "tags": [
      "Xbox 360",
      "THQ",
      "Wrestling",
      "WWE",
      "XenonRecomp"
    ]
  },
  {
    "id": "kaikoclanworth1-wwe-svr2011-pc",
    "nome": "WWE SmackDown vs. Raw 2011",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-SVR11",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "KaikoClanworth1/wwe-svr2011-pc",
    "repoUrl": "https://github.com/KaikoClanworth1/wwe-svr2011-pc",
    "descricao": "Port nativo para PC de SVR 2011 com modo WWE Universe, física de mesas e cadeiras aprimorada.",
    "termoBuscaCapa": "WWE_SmackDown_vs._Raw_2011",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T08:41:16Z",
    "stars": 223,
    "versaoPadrao": "v2.3.0",
    "tags": [
      "Xbox 360",
      "THQ",
      "WWE",
      "XenonRecomp"
    ]
  },
  {
    "id": "novapowers0-dbz-budokai-3-hd-collection",
    "nome": "Dragon Ball Z: Budokai 3 HD",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-DBZ-B3",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "novapowers0/DBZ-Budokai-3-HD-Collection",
    "repoUrl": "https://github.com/novapowers0/DBZ-Budokai-3-HD-Collection",
    "descricao": "Recompilação estática de Dragon Ball Z: Budokai 3 HD de Xbox 360 para PC com lutas em 60 FPS estonteantes.",
    "termoBuscaCapa": "Dragon_Ball_Z:_Budokai_3",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T01:39:35Z",
    "stars": 273,
    "versaoPadrao": "v1.5.8",
    "tags": [
      "Xbox 360",
      "Bandai Namco",
      "Fighting",
      "Goku",
      "XenonRecomp"
    ]
  },
  {
    "id": "iexplosiverage-dbz-burst-limit-recompiled",
    "nome": "Dragon Ball Z: Burst Limit",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-DBZ-BL",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "iExplosiveRage/DBZ-Burst-Limit-Recompiled",
    "repoUrl": "https://github.com/iExplosiveRage/DBZ-Burst-Limit-Recompiled",
    "descricao": "Port nativo de Burst Limit para PC com visual cel-shading cinematográfico impecável e combos sem delay.",
    "termoBuscaCapa": "Dragon_Ball_Z:_Burst_Limit",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T06:05:36Z",
    "stars": 146,
    "versaoPadrao": "v0.8.7",
    "tags": [
      "Xbox 360",
      "Dimps",
      "Fighting",
      "Anime",
      "XenonRecomp"
    ]
  },
  {
    "id": "tekrantgaming-earthworm-jim-hd-recompiled",
    "nome": "Earthworm Jim HD",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "584109B5",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TekRantGaming/earthworm-jim-hd-recompiled",
    "repoUrl": "https://github.com/TekRantGaming/earthworm-jim-hd-recompiled",
    "descricao": "Port nativo da versão HD remasterizada de Earthworm Jim com arte repintada e trilha orquestrada no Windows.",
    "termoBuscaCapa": "Earthworm_Jim",
    "capaManual": null,
    "dataAtualizacao": "2026-12-21T15:11:21Z",
    "stars": 162,
    "versaoPadrao": "v2.1.0",
    "tags": [
      "Xbox 360",
      "Shiny Entertainment",
      "Platformer",
      "XenonRecomp"
    ]
  },
  {
    "id": "birabittoh-eternalsonatareprise",
    "nome": "Eternal Sonata (Reprise)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-ES",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "birabittoh/EternalSonataReprise",
    "repoUrl": "https://github.com/birabittoh/EternalSonataReprise",
    "descricao": "Recompilação de Eternal Sonata com a belíssima jornada lírica inspirada nas músicas de Frédéric Chopin no PC.",
    "termoBuscaCapa": "Eternal_Sonata",
    "capaManual": null,
    "dataAtualizacao": "2026-12-03T20:34:38Z",
    "stars": 261,
    "versaoPadrao": "v1.4.0",
    "tags": [
      "Xbox 360",
      "tri-Crescendo",
      "JRPG",
      "Chopin",
      "XenonRecomp"
    ]
  },
  {
    "id": "whompay-fncreborn",
    "nome": "Fight Night Champion (FNC Reborn)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-FNC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "whompay/FNCReborn",
    "repoUrl": "https://github.com/whompay/FNCReborn",
    "descricao": "O mais elogiado simulador de boxe da EA Sports executado diretamente no Windows com modo Champion a 60 FPS.",
    "termoBuscaCapa": "Fight_Night_Champion",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T21:33:37Z",
    "stars": 149,
    "versaoPadrao": "v1.1",
    "tags": [
      "Xbox 360",
      "EA Sports",
      "Boxing",
      "XenonRecomp"
    ]
  },
  {
    "id": "saulob-hard-corps-uprising-recompiled",
    "nome": "Hard Corps: Uprising",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-HCU",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "saulob/hard-corps-uprising-recompiled",
    "repoUrl": "https://github.com/saulob/hard-corps-uprising-recompiled",
    "descricao": "Recompilação estática do acelerado sucessor espiritual de Contra desenvolvido pela Arc System Works para Xbox 360.",
    "termoBuscaCapa": "Hard_Corps:_Uprising",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T00:34:52Z",
    "stars": 108,
    "versaoPadrao": "v1.0.0",
    "tags": [
      "Xbox 360",
      "Arc System Works",
      "Konami",
      "Run and Gun"
    ]
  },
  {
    "id": "birabittoh-kameorepowered",
    "nome": "Kameo: Elements of Power",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-KAMEO",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "MaxDeadBear/KameoRePowered",
    "repoUrl": "https://github.com/MaxDeadBear/KameoRePowered",
    "descricao": "O clássico de lançamento da Rareware para Xbox 360 totalmente recompiled para computadores modernos com 4K.",
    "termoBuscaCapa": "Kameo",
    "capaManual": null,
    "dataAtualizacao": "2026-11-05T00:07:35Z",
    "stars": 106,
    "versaoPadrao": "v0.3.4",
    "tags": [
      "Xbox 360",
      "Rare",
      "Action-Adventure",
      "XenonRecomp"
    ]
  },
  {
    "id": "tekrantgaming-king-kong-recompiled",
    "nome": "Peter Jackson's King Kong",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-KONG",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TekRantGaming/king-kong-recompiled",
    "repoUrl": "https://github.com/TekRantGaming/king-kong-recompiled",
    "descricao": "Port nativo da aclamada versão de Xbox 360 com iluminação volumétrica e sem interface invasiva.",
    "termoBuscaCapa": "Peter_Jackson's_King_Kong",
    "capaManual": null,
    "dataAtualizacao": "2026-12-21T16:16:07Z",
    "stars": 340,
    "versaoPadrao": "v2.1.5",
    "tags": [
      "Xbox 360",
      "Ubisoft",
      "Michel Ancel",
      "FPS",
      "King Kong"
    ]
  },
  {
    "id": "nevercookfirst-dimensionsrecomp",
    "nome": "LEGO Dimensions",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-LEGODIM",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "NeverCookFirst/DimensionsRecomp",
    "repoUrl": "https://github.com/NeverCookFirst/DimensionsRecomp",
    "descricao": "Port nativo com emulação de Toy Pad integrada para jogar todas as franquias da LEGO no PC sem periférico físico.",
    "termoBuscaCapa": "Lego_Dimensions",
    "capaManual": null,
    "dataAtualizacao": "2026-11-16T14:24:18Z",
    "stars": 264,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "Xbox 360",
      "TT Games",
      "LEGO",
      "Toys-to-life",
      "XenonRecomp"
    ]
  },
  {
    "id": "nebadasswifty-masseffect-nx",
    "nome": "Mass Effect 1 (Xbox 360 Recomp)",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-ME1",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "nebadasSwifty/masseffect-nx",
    "repoUrl": "https://github.com/nebadasSwifty/masseffect-nx",
    "descricao": "Recompilação estática do primeiro Mass Effect da BioWare executando os binários originais em alta performance.",
    "termoBuscaCapa": "Mass_Effect_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-10T21:15:59Z",
    "stars": 57,
    "versaoPadrao": "v0.3.0",
    "tags": [
      "Xbox 360",
      "BioWare",
      "Sci-Fi RPG",
      "Shepard",
      "XenonRecomp"
    ]
  },
  {
    "id": "kawaiibunga-mkvdcu-recomp",
    "nome": "Mortal Kombat vs. DC Universe",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-MKVDC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "KawaiiBunga/MKVDCU-Recomp",
    "repoUrl": "https://github.com/KawaiiBunga/MKVDCU-Recomp",
    "descricao": "Port nativo do crossover de 2008 entre os lutadores do Reino da Terra e os heróis da Liga da Justiça.",
    "termoBuscaCapa": "Mortal_Kombat_vs._DC_Universe",
    "capaManual": null,
    "dataAtualizacao": "2026-09-23T18:31:09Z",
    "stars": 78,
    "versaoPadrao": "v0.2.1",
    "tags": [
      "Xbox 360",
      "Midway",
      "Fighting",
      "DC Comics",
      "Mortal Kombat"
    ]
  },
  {
    "id": "jorjbarbosa-naruto-rise-recomp",
    "nome": "Naruto: Rise of a Ninja",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-NARUTO",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "jorjbarbosa/naruto-rise-recomp",
    "repoUrl": "https://github.com/jorjbarbosa/naruto-rise-recomp",
    "descricao": "O adorado exclusivo de Xbox 360 com a recriação aberta da Vila da Folha portada pela comunidade para PC.",
    "termoBuscaCapa": "Naruto:_Rise_of_a_Ninja",
    "capaManual": null,
    "dataAtualizacao": "2026-11-01T17:38:30Z",
    "stars": 280,
    "versaoPadrao": "v0.4.2-beta",
    "tags": [
      "Xbox 360",
      "Ubisoft Montreal",
      "Anime",
      "Open World",
      "XenonRecomp"
    ]
  },
  {
    "id": "nikolaygorb-perfectdarkzerorecomp",
    "nome": "Perfect Dark Zero",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-PDZ",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "nikolaygorb/PerfectDarkZeroRecomp",
    "repoUrl": "https://github.com/nikolaygorb/PerfectDarkZeroRecomp",
    "descricao": "Recompilação estática de Perfect Dark Zero com mira por mouse, 120 FPS e suporte a telas ultrawide.",
    "termoBuscaCapa": "Perfect_Dark_Zero",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T11:18:49Z",
    "stars": 121,
    "versaoPadrao": "3.1",
    "tags": [
      "Xbox 360",
      "Rare",
      "FPS",
      "Joanna Dark",
      "XenonRecomp"
    ]
  },
  {
    "id": "m1ndcrap-sega-superstars-tennis-rematch",
    "nome": "Sega Superstars Tennis",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-SST",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "m1ndcrap/Sega-Superstars-Tennis-ReMatch",
    "repoUrl": "https://github.com/m1ndcrap/Sega-Superstars-Tennis-ReMatch",
    "descricao": "Port nativo de tênis com Sonic, Beat de Jet Set Radio, AiAi de Super Monkey Ball e outros ícones da SEGA.",
    "termoBuscaCapa": "Sega_Superstars_Tennis",
    "capaManual": null,
    "dataAtualizacao": "2026-10-24T16:39:28Z",
    "stars": 24,
    "versaoPadrao": "v0.6.1",
    "tags": [
      "Xbox 360",
      "Sumo Digital",
      "SEGA",
      "Tennis",
      "XenonRecomp"
    ]
  },
  {
    "id": "masterspike52-renut",
    "nome": "Banjo-Kazooie: Nuts & Bolts",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-BK-NB",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "masterspike52/reNut",
    "repoUrl": "https://github.com/masterspike52/reNut",
    "descricao": "Recompilação de Nuts & Bolts com construção de veículos customizados sem travamentos e resolução 4K.",
    "termoBuscaCapa": "Banjo-Kazooie:_Nuts_%26_Bolts",
    "capaManual": null,
    "dataAtualizacao": "2026-12-02T23:25:49Z",
    "stars": 273,
    "versaoPadrao": "gonnatakeasmallbreak",
    "tags": [
      "Xbox 360",
      "Rare",
      "Vehicle Sandbox",
      "XenonRecomp"
    ]
  },
  {
    "id": "masterspike52-redahm",
    "nome": "Destroy All Humans! Path of the Furon",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-DAH-PF",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "masterspike52/reDAHM",
    "repoUrl": "https://github.com/masterspike52/reDAHM",
    "descricao": "Port nativo do terceiro capítulo da série onde Crypto desencadeia o caos alienígena nos anos 70.",
    "termoBuscaCapa": "Destroy_All_Humans!_Path_of_the_Furon",
    "capaManual": null,
    "dataAtualizacao": "2026-08-24T04:41:11Z",
    "stars": 65,
    "versaoPadrao": "new",
    "tags": [
      "Xbox 360",
      "THQ",
      "Sci-Fi Comedy",
      "Open World"
    ]
  },
  {
    "id": "eandis-sdoj-recomp",
    "nome": "DoDonPachi Saidaioujou",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-DODON",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "eandis/SDOJ-Recomp",
    "repoUrl": "https://github.com/eandis/SDOJ-Recomp",
    "descricao": "Port nativo para PC do reverenciado shoot-em-up bullet hell da Cave com lag de input imperceptível.",
    "termoBuscaCapa": "DoDonPachi",
    "capaManual": null,
    "dataAtualizacao": "2026-10-31T16:52:46Z",
    "stars": 202,
    "versaoPadrao": "v1.51.4",
    "tags": [
      "Xbox 360",
      "Cave",
      "Bullet Hell",
      "Shmup",
      "XenonRecomp"
    ]
  },
  {
    "id": "saulob-geometry-wars-retro-evolved-2-recompiled",
    "nome": "Geometry Wars: Retro Evolved 2",
    "console": "XBOX360",
    "consoleNome": "Xbox 360",
    "codigoJogo": "X360-GW2",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "saulob/geometry-wars-retro-evolved-2-recompiled",
    "repoUrl": "https://github.com/saulob/geometry-wars-retro-evolved-2-recompiled",
    "descricao": "Recompilação estática do lendário shooter arcade da Bizarre Creations com partículas deslumbrantes em 240Hz.",
    "termoBuscaCapa": "Geometry_Wars:_Retro_Evolved_2",
    "capaManual": null,
    "dataAtualizacao": "2026-10-25T18:56:40Z",
    "stars": 86,
    "versaoPadrao": "v0.6.1",
    "tags": [
      "Xbox 360",
      "Bizarre Creations",
      "Twin-Stick Shooter",
      "Arcade"
    ]
  },
  {
    "id": "felipeprado0-gow3-pc",
    "nome": "God of War III Remastered (PC Native)",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA01623",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "FelipePrado0/SpartanPort",
    "repoUrl": "https://github.com/FelipePrado0/SpartanPort",
    "descricao": "Camada de execução nativa e port para Windows de God of War III Remastered do PS4 via Vulkan com alta taxa de quadros.",
    "termoBuscaCapa": "God_of_War_III",
    "capaManual": null,
    "dataAtualizacao": "2026-12-28T02:32:26Z",
    "stars": 5268,
    "versaoPadrao": "windows-v3.4.0",
    "tags": [
      "PS4",
      "Sony",
      "Kratos",
      "Vulkan",
      "CUSA01623"
    ]
  },
  {
    "id": "red-tv141-dc2-ps2recomp",
    "nome": "Dark Cloud 2 (Dark Chronicle)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SCUS-97213",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Red-tv141/DC2-PS2RECOMP",
    "repoUrl": "https://github.com/Red-tv141/DC2-PS2RECOMP",
    "descricao": "Port nativo para PC por recompilação do célebre RPG de ação da Level-5 com sistema Georama em alta resolução.",
    "termoBuscaCapa": "Dark_Cloud_2",
    "capaManual": null,
    "dataAtualizacao": "2026-10-10T19:50:12Z",
    "stars": 44,
    "versaoPadrao": "0.9.5",
    "tags": [
      "PS2",
      "Level-5",
      "Action RPG",
      "PS2Recomp"
    ]
  },
  {
    "id": "sinan-karakaya-dq8-recompiled",
    "nome": "Dragon Quest VIII: Journey of the Cursed King",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-21207",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Sinan-Karakaya/DQ8-Recompiled",
    "repoUrl": "https://github.com/Sinan-Karakaya/DQ8-Recompiled",
    "descricao": "Recompilação do épico Dragon Quest VIII no PC com orquestra sinfônica integrada e cel-shading em 4K.",
    "termoBuscaCapa": "Dragon_Quest_VIII:_Journey_of_the_Cursed_King",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T08:31:27Z",
    "stars": 187,
    "versaoPadrao": "496e32b",
    "tags": [
      "PS2",
      "Square Enix",
      "Level-5",
      "JRPG",
      "PS2Recomp"
    ]
  },
  {
    "id": "jcsix694-def-jam-vendetta-recomp",
    "nome": "Def Jam Vendetta",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20612",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "jcsix694/def-jam-vendetta-recomp",
    "repoUrl": "https://github.com/jcsix694/def-jam-vendetta-recomp",
    "descricao": "Port nativo do primeiro Def Jam com motor da AKI Corporation rodando sem latência no Windows.",
    "termoBuscaCapa": "Def_Jam_Vendetta",
    "capaManual": null,
    "dataAtualizacao": "2026-12-13T22:05:04Z",
    "stars": 73,
    "versaoPadrao": "v0.8.2",
    "tags": [
      "PS2",
      "EA Sports BIG",
      "Wrestling",
      "Hip-Hop"
    ]
  },
  {
    "id": "danisandoval-fukami",
    "nome": "Ridge Racer V (Fukami)",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20002",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "danisandoval/fukami",
    "repoUrl": "https://github.com/danisandoval/fukami",
    "descricao": "Recompilação estática de Ridge Racer V do PS2 com suporte a resoluções ultrawide e resposta imediata de controles.",
    "termoBuscaCapa": "Ridge_Racer_V",
    "capaManual": null,
    "dataAtualizacao": "2026-10-14T11:05:05Z",
    "stars": 120,
    "versaoPadrao": "v1.1.0",
    "tags": [
      "PS2",
      "Namco",
      "Racing",
      "Drift"
    ]
  },
  {
    "id": "aikatore-recvx-enhanced-recomp",
    "nome": "Resident Evil - Code: Veronica X",
    "console": "PS2",
    "consoleNome": "PlayStation 2",
    "codigoJogo": "SLUS-20184",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "aikatore/recvx-enhanced-port",
    "repoUrl": "https://github.com/aikatore/recvx-enhanced-port",
    "descricao": "Port nativo da versão aprimorada de Code: Veronica X para PC com renderizador moderno e controles analógicos livres.",
    "termoBuscaCapa": "Resident_Evil_–_Code:_Veronica",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T14:24:52Z",
    "stars": 374,
    "versaoPadrao": "v0.10.1",
    "tags": [
      "PS2",
      "Capcom",
      "Claire Redfield",
      "Survival Horror"
    ]
  },
  {
    "id": "novapowers0-bloodyroar2recomp",
    "nome": "Bloody Roar 2",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00854",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "novapowers0/BloodyRoar2Recomp",
    "repoUrl": "https://github.com/novapowers0/BloodyRoar2Recomp",
    "descricao": "Port nativo do clássico jogo de luta onde os combatentes se transformam em feras, com 60 FPS e suporte a gamepads.",
    "termoBuscaCapa": "Bloody_Roar_2",
    "capaManual": null,
    "dataAtualizacao": "2026-09-26T09:39:14Z",
    "stars": 109,
    "versaoPadrao": "v0.7.1",
    "tags": [
      "PS1",
      "Hudson Soft",
      "Fighting",
      "Beast Mode"
    ]
  },
  {
    "id": "fabioap-cpu-tekken3recomp",
    "nome": "Tekken 3 (PS1 Recomp)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00402",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "FishB0nes98/Tekken3Recompiled",
    "repoUrl": "https://github.com/FishB0nes98/Tekken3Recompiled",
    "descricao": "Port nativo do ápice dos jogos de luta do PS1 Tekken 3 com carregamento em milissegundos e suporte a netplay.",
    "termoBuscaCapa": "Tekken_3",
    "capaManual": null,
    "dataAtualizacao": "2026-09-23T15:07:44Z",
    "stars": 101,
    "versaoPadrao": "v0.1.4",
    "tags": [
      "PS1",
      "Namco",
      "Fighting",
      "Tekken",
      "PS1Recomp"
    ]
  },
  {
    "id": "technicallycomputers-klonoa-door-to-phantomile",
    "nome": "Klonoa: Door to Phantomile",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00527",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TechnicallyComputers/Klonoa-Door-to-Phantomile",
    "repoUrl": "https://github.com/TechnicallyComputers/Klonoa-Door-to-Phantomile",
    "descricao": "Port nativo do cultuado jogo 2.5D de plataforma da Namco com geometria perfeita sem distorções de PS1.",
    "termoBuscaCapa": "Klonoa:_Door_to_Phantomile",
    "capaManual": null,
    "dataAtualizacao": "2026-10-01T06:22:41Z",
    "stars": 50,
    "versaoPadrao": "v0.1.4",
    "tags": [
      "PS1",
      "Namco",
      "Platformer",
      "Klonoa"
    ]
  },
  {
    "id": "technicallycomputers-metal-slug-x-recomp",
    "nome": "Metal Slug X (PS1 Recomp)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-01312",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TechnicallyComputers/Metal-Slug-X-Recomp",
    "repoUrl": "https://github.com/TechnicallyComputers/Metal-Slug-X-Recomp",
    "descricao": "Port nativo por recompilação de Metal Slug X com taxa de quadros perfeitamente estável sem slowdowns.",
    "termoBuscaCapa": "Metal_Slug_X",
    "capaManual": null,
    "dataAtualizacao": "2026-10-01T06:29:18Z",
    "stars": 17,
    "versaoPadrao": "v0.1.21",
    "tags": [
      "PS1",
      "SNK",
      "Run and Gun",
      "Arcade"
    ]
  },
  {
    "id": "technicallycomputers-marvel-vs-capcom-clash-of-super-heroes-recomp",
    "nome": "Marvel vs. Capcom: Clash of Super Heroes",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-01053",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TechnicallyComputers/Marvel-vs.-Capcom-Clash-of-Super-Heroes-Recomp",
    "repoUrl": "https://github.com/TechnicallyComputers/Marvel-vs.-Capcom-Clash-of-Super-Heroes-Recomp",
    "descricao": "Recompilação nativa de Marvel vs. Capcom com tempo de resposta preciso para combos e suporte a arcade sticks.",
    "termoBuscaCapa": "Marvel_vs._Capcom:_Clash_of_Super_Heroes",
    "capaManual": null,
    "dataAtualizacao": "2026-10-01T06:24:13Z",
    "stars": 20,
    "versaoPadrao": "v0.3.19",
    "tags": [
      "PS1",
      "Capcom",
      "Fighting",
      "Marvel",
      "Tag Team"
    ]
  },
  {
    "id": "technicallycomputers-street-fighter-alpha-3-recomp",
    "nome": "Street Fighter Alpha 3",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00821",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TechnicallyComputers/Street-Fighter-Alpha-3-Recomp",
    "repoUrl": "https://github.com/TechnicallyComputers/Street-Fighter-Alpha-3-Recomp",
    "descricao": "Port nativo de SFA3 com o modo World Tour completo rodando em código x86/x64 nativo para Windows.",
    "termoBuscaCapa": "Street_Fighter_Alpha_3",
    "capaManual": null,
    "dataAtualizacao": "2026-10-01T06:31:35Z",
    "stars": 90,
    "versaoPadrao": "v0.2.16",
    "tags": [
      "PS1",
      "Capcom",
      "Fighting",
      "Street Fighter"
    ]
  },
  {
    "id": "technicallycomputers-twistedmetal4recomp",
    "nome": "Twisted Metal 4",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCUS-94560",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TechnicallyComputers/TwistedMetal4Recomp",
    "repoUrl": "https://github.com/TechnicallyComputers/TwistedMetal4Recomp",
    "descricao": "Port nativo do clássico combate veicular da 989 Studios com trilha de Rob Zombie e suporte a multiplayer local.",
    "termoBuscaCapa": "Twisted_Metal_4",
    "capaManual": null,
    "dataAtualizacao": "2026-10-11T20:59:48Z",
    "stars": 39,
    "versaoPadrao": "v0.3.37",
    "tags": [
      "PS1",
      "989 Studios",
      "Vehicular Combat",
      "Sweet Tooth"
    ]
  },
  {
    "id": "alexbeavs-ps1-ports-syphon-filter-2-recomp",
    "nome": "Syphon Filter 2",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCUS-94451",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "alexbeavs-ps1-ports/syphon-filter-2-recomp",
    "repoUrl": "https://github.com/alexbeavs-ps1-ports/syphon-filter-2-recomp",
    "descricao": "Recompilação estática de Syphon Filter 2 com Gabe Logan e Lian Xing com resolução HD e controles DualShock.",
    "termoBuscaCapa": "Syphon_Filter_2",
    "capaManual": null,
    "dataAtualizacao": "2026-09-23T17:20:48Z",
    "stars": 53,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "PS1",
      "Eidetic",
      "Stealth Shooter",
      "Gabe Logan"
    ]
  },
  {
    "id": "alexbeavs-ps1-ports-parasite-eve-recomp",
    "nome": "Parasite Eve",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00662",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "alexbeavs-ps1-ports/parasite-eve-recomp",
    "repoUrl": "https://github.com/alexbeavs-ps1-ports/parasite-eve-recomp",
    "descricao": "Port nativo do cinemático RPG de ação da Square com Aya Brea em Nova York com carregamento sem espera.",
    "termoBuscaCapa": "Parasite_Eve_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-21T03:21:18Z",
    "stars": 47,
    "versaoPadrao": "v0.4.3",
    "tags": [
      "PS1",
      "Square",
      "Cinematic RPG",
      "Survival Horror"
    ]
  },
  {
    "id": "opokxeno-xenogears-recomp",
    "nome": "Xenogears (PC Recomp)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00664",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "OpokXeno/xenogears-recomp",
    "repoUrl": "https://github.com/OpokXeno/xenogears-recomp",
    "descricao": "Recompilação estática da monumental obra-prima de Tetsuya Takahashi para Windows com texturas nítidas.",
    "termoBuscaCapa": "Xenogears",
    "capaManual": null,
    "dataAtualizacao": "2026-10-29T18:05:53Z",
    "stars": 88,
    "versaoPadrao": "v0.11.3",
    "tags": [
      "PS1",
      "Square",
      "Mecha JRPG",
      "Takahashi"
    ]
  },
  {
    "id": "unchiga-yugiohforbiddenmemoriesrecomp",
    "nome": "Yu-Gi-Oh! Forbidden Memories",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-014.11",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Unchiga/YuGiOhForbiddenMemoriesRecomp",
    "repoUrl": "https://github.com/Unchiga/YuGiOhForbiddenMemoriesRecomp",
    "descricao": "Port nativo do cultuado Yu-Gi-Oh! de PS1 no PC com duelos instantâneos, fusões sem delay e animações em 60 FPS.",
    "termoBuscaCapa": "Yu-Gi-Oh!_Forbidden_Memories",
    "capaManual": null,
    "dataAtualizacao": "2026-09-20T04:49:40Z",
    "stars": 151,
    "versaoPadrao": "v0.6.2",
    "tags": [
      "PS1",
      "Konami",
      "Card Game",
      "Yu-Gi-Oh"
    ]
  },
  {
    "id": "mstan-tombarecomp",
    "nome": "Tomba!",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCUS-94236",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mstan/TombaRecomp",
    "repoUrl": "https://github.com/mstan/TombaRecomp",
    "descricao": "Port nativo do clássico jogo de plataforma e missões não-lineares da Whoopee Camp no Windows.",
    "termoBuscaCapa": "Tomba!",
    "capaManual": null,
    "dataAtualizacao": "2026-12-26T11:13:36Z",
    "stars": 91,
    "versaoPadrao": "v1.1.0",
    "tags": [
      "PS1",
      "Whoopee Camp",
      "Platformer",
      "Metroidvania"
    ]
  },
  {
    "id": "mstan-tomba2recomp",
    "nome": "Tomba! 2: The Evil Swine Return",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SCUS-94454",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mstan/Tomba2Recomp",
    "repoUrl": "https://github.com/mstan/Tomba2Recomp",
    "descricao": "Recompilação estática de Tomba 2 com suporte a resoluções modernas e resposta analógica suave.",
    "termoBuscaCapa": "Tomba!_2:_The_Evil_Swine_Return",
    "capaManual": null,
    "dataAtualizacao": "2026-11-26T02:17:49Z",
    "stars": 35,
    "versaoPadrao": "v0.3.7",
    "tags": [
      "PS1",
      "Whoopee Camp",
      "Platformer",
      "Adventure"
    ]
  },
  {
    "id": "mstan-megamanx4recomp",
    "nome": "Mega Man X4 (PS1 Recomp)",
    "console": "PS1",
    "consoleNome": "PlayStation 1",
    "codigoJogo": "SLUS-00561",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mstan/MegaManX4Recomp",
    "repoUrl": "https://github.com/mstan/MegaManX4Recomp",
    "descricao": "Port nativo com suporte a coop, 60 FPS perfeitos e áudio WAV com X e Zero jogáveis no PC.",
    "termoBuscaCapa": "Mega_Man_X4",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T05:56:36Z",
    "stars": 161,
    "versaoPadrao": "v1.0.40",
    "tags": [
      "PS1",
      "Capcom",
      "Action Platformer",
      "Mega Man",
      "Zero"
    ]
  },
  {
    "id": "opencommunityedition-opence",
    "nome": "Halo: Combat Evolved (OpenCE)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4D530004",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "OpenCommunityEdition/OpenCE",
    "repoUrl": "https://github.com/OpenCommunityEdition/OpenCE",
    "descricao": "Port nativo e engenharia reversa do código original de Halo 1 do Xbox Clássico com multiplayer moderno e shaders fiéis.",
    "termoBuscaCapa": "Halo:_Combat_Evolved",
    "capaManual": null,
    "dataAtualizacao": "2026-12-27T15:59:15Z",
    "stars": 2151,
    "versaoPadrao": "build-706",
    "tags": [
      "Xbox",
      "Bungie",
      "Master Chief",
      "FPS",
      "Multiplayer"
    ]
  },
  {
    "id": "timftw21-burnout2-recompilation",
    "nome": "Burnout 2: Point of Impact",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4153000F",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "timftw21/burnout2-recompilation",
    "repoUrl": "https://github.com/timftw21/burnout2-recompilation",
    "descricao": "Recompilação estática de Burnout 2 com o aclamado modo Crash executando nativamente no PC com 60 FPS.",
    "termoBuscaCapa": "Burnout_2:_Point_of_Impact",
    "capaManual": null,
    "dataAtualizacao": "2026-12-31T19:50:25Z",
    "stars": 63,
    "versaoPadrao": "v1.20.0",
    "tags": [
      "Xbox",
      "Criterion",
      "Arcade Racing",
      "Crash Mode"
    ]
  },
  {
    "id": "parkerallan-doa3-recomp",
    "nome": "Dead or Alive 3 (Recompiled)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "54430001",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "parkerallan/doa3-recomp",
    "repoUrl": "https://github.com/parkerallan/doa3-recomp",
    "descricao": "Port nativo do impressionante jogo de luta de lançamento do Xbox com física de roupas e cenários destrutíveis.",
    "termoBuscaCapa": "Dead_or_Alive_3",
    "capaManual": null,
    "dataAtualizacao": "2026-10-24T02:14:46Z",
    "stars": 133,
    "versaoPadrao": "v1.0.7",
    "tags": [
      "Xbox",
      "Team Ninja",
      "Tecmo",
      "Fighting"
    ]
  },
  {
    "id": "norain211-doaxvb-re",
    "nome": "Dead or Alive Xtreme Beach Volleyball",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "54430003",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "NoRain211/doaxvb-re",
    "repoUrl": "https://github.com/NoRain211/doaxvb-re",
    "descricao": "Recompilação nativa de DOAX do Xbox Clássico com shaders de água aprimorados e tempos de carga inexistentes.",
    "termoBuscaCapa": "Dead_or_Alive_Xtreme_Beach_Volleyball",
    "capaManual": null,
    "dataAtualizacao": "2026-11-28T07:54:03Z",
    "stars": 297,
    "versaoPadrao": "v0.8.1",
    "tags": [
      "Xbox",
      "Team Ninja",
      "Sports",
      "Minigames"
    ]
  },
  {
    "id": "gumpolas-tootawersrecomp",
    "nome": "The Lord of the Rings: The Two Towers",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4541001D",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Gumpolas/TooTawersRecomp",
    "repoUrl": "https://github.com/Gumpolas/TooTawersRecomp",
    "descricao": "Port nativo do consagrado hack and slash de O Senhor dos Anéis: As Duas Torres da EA Games.",
    "termoBuscaCapa": "The_Lord_of_the_Rings:_The_Two_Towers_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-22T21:07:13Z",
    "stars": 130,
    "versaoPadrao": "2.0.5",
    "tags": [
      "Xbox",
      "EA Games",
      "Hack and Slash",
      "Lord of the Rings"
    ]
  },
  {
    "id": "tgp482-scda-xberecomp",
    "nome": "Tom Clancy's Splinter Cell: Double Agent (Version 2)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "5553004C",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TGP482/SCDA-XBERecomp",
    "repoUrl": "https://github.com/TGP482/SCDA-XBERecomp",
    "descricao": "Port nativo da 'Version 2' de Double Agent (exclusiva dos consoles antigos), considerada pelos fãs a verdadeira continuação de Chaos Theory.",
    "termoBuscaCapa": "Tom_Clancy's_Splinter_Cell:_Double_Agent",
    "capaManual": null,
    "dataAtualizacao": "2026-11-30T17:26:21Z",
    "stars": 577,
    "versaoPadrao": "V4",
    "tags": [
      "Xbox",
      "Ubisoft Montreal",
      "Stealth",
      "Sam Fisher"
    ]
  },
  {
    "id": "portingpete-black-2006-recomp",
    "nome": "BLACK (2006)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "45410083",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "portingpete/Black-2006-Recomp",
    "repoUrl": "https://github.com/portingpete/Black-2006-Recomp",
    "descricao": "Recompilação estática do lendário FPS \"Gun-Porn\" da Criterion Games com explosões volumétricas e 60 FPS no PC.",
    "termoBuscaCapa": "Black_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-22T14:54:57Z",
    "stars": 264,
    "versaoPadrao": "v0.1.0-alpha.5",
    "tags": [
      "Xbox",
      "Criterion",
      "EA Games",
      "Gun-Porn",
      "Destruction"
    ]
  },
  {
    "id": "dinosaurplanetrecomp-dino-recomp",
    "nome": "Dinosaur Planet (N64 Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-DINO",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "DinosaurPlanetRecomp/dino-recomp",
    "repoUrl": "https://github.com/DinosaurPlanetRecomp/dino-recomp",
    "descricao": "Port nativo e recompilação do mítico jogo cancelado da Rareware com Sabre e Krystal antes de virar Star Fox Adventures.",
    "termoBuscaCapa": "Star_Fox_Adventures",
    "capaManual": null,
    "dataAtualizacao": "2026-12-25T23:44:57Z",
    "stars": 346,
    "versaoPadrao": "v0.3.1",
    "tags": [
      "N64",
      "Rareware",
      "Action-Adventure",
      "Krystal",
      "N64Recomp"
    ]
  },
  {
    "id": "klorfmorf-goemon64recomp",
    "nome": "Mystical Ninja Starring Goemon",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NGME",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "klorfmorf/Goemon64Recomp",
    "repoUrl": "https://github.com/klorfmorf/Goemon64Recomp",
    "descricao": "Port nativo do hilário e carismático jogo de aventura 3D da Konami com batalhas de robôs gigantes no PC.",
    "termoBuscaCapa": "Mystical_Ninja_Starring_Goemon",
    "capaManual": null,
    "dataAtualizacao": "2026-01-31T15:40:34Z",
    "stars": 346,
    "versaoPadrao": "v0.2.0-dev",
    "tags": [
      "N64",
      "Konami",
      "Action-Adventure",
      "Goemon",
      "N64Recomp"
    ]
  },
  {
    "id": "sciaschi-cbfd-recompiled",
    "nome": "Conker's Bad Fur Day (CBFD Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NFUE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "sciaschi/CBFD-Recompiled",
    "repoUrl": "https://github.com/sciaschi/CBFD-Recompiled",
    "descricao": "Recompilação estática de Conker's Bad Fur Day (N64) para PC com suporte a multiplayer local e online, humor sem censura e 60 FPS cravados.",
    "termoBuscaCapa": "Conker's_Bad_Fur_Day",
    "capaManual": null,
    "dataAtualizacao": "2026-11-19T02:38:18Z",
    "stars": 378,
    "versaoPadrao": "V0.1.7",
    "tags": [
      "N64",
      "Rareware",
      "Comedy",
      "Multiplayer",
      "N64Recomp"
    ]
  },
  {
    "id": "cellenseres-sssv-recomp",
    "nome": "Space Station Silicon Valley",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NSVE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Cellenseres/SSSV_Recomp",
    "repoUrl": "https://github.com/Cellenseres/SSSV_Recomp",
    "descricao": "Port nativo da inovadora criação da DMA Design (Rockstar North) com possessão de animais robôs no PC.",
    "termoBuscaCapa": "Space_Station_Silicon_Valley",
    "capaManual": null,
    "dataAtualizacao": "2026-03-13T13:03:41Z",
    "stars": 112,
    "versaoPadrao": "v0.2.0",
    "tags": [
      "N64",
      "DMA Design",
      "Rockstar",
      "Puzzle-Platformer"
    ]
  },
  {
    "id": "thatguymcd-glover-r",
    "nome": "Glover (Recompiled)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NGVE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ThatGuyMcd/Glover-R",
    "repoUrl": "https://github.com/ThatGuyMcd/Glover-R",
    "descricao": "Recompilação estática de Glover com física de bola calibrada, suporte a controles analógicos modernos e 60 FPS.",
    "termoBuscaCapa": "Glover_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-06T14:53:06Z",
    "stars": 29,
    "versaoPadrao": "v1.0.1",
    "tags": [
      "N64",
      "Interactive Studios",
      "Physics Platformer"
    ]
  },
  {
    "id": "thatguymcd-rocket-r",
    "nome": "Rocket: Robot on Wheels",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NRKE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ThatGuyMcd/Rocket-R",
    "repoUrl": "https://github.com/ThatGuyMcd/Rocket-R",
    "descricao": "Port nativo do primeiro jogo da Sucker Punch com motor de física avançado para a época rodando com máxima precisão.",
    "termoBuscaCapa": "Rocket:_Robot_on_Wheels",
    "capaManual": null,
    "dataAtualizacao": "2026-09-27T22:48:32Z",
    "stars": 52,
    "versaoPadrao": "v.1.0.1",
    "tags": [
      "N64",
      "Sucker Punch",
      "Physics Engine",
      "Platformer"
    ]
  },
  {
    "id": "danielgomesvieira2000-wave-race-64-recomp",
    "nome": "Wave Race 64",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NWRE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "danielgomesvieira2000/wave-race-64-recomp",
    "repoUrl": "https://github.com/danielgomesvieira2000/wave-race-64-recomp",
    "descricao": "Recompilação estática de Wave Race 64 com a física de ondas aquáticas da Nintendo em 60/120 FPS e suporte a widescreen.",
    "termoBuscaCapa": "Wave_Race_64",
    "capaManual": null,
    "dataAtualizacao": "2026-09-14T10:02:23Z",
    "stars": 105,
    "versaoPadrao": "v1.0.2",
    "tags": [
      "N64",
      "Nintendo",
      "Jet Ski",
      "Water Physics",
      "N64Recomp"
    ]
  },
  {
    "id": "linkssy2-roadrash64recompiled",
    "nome": "Road Rash 64",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NR6E",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "linkssy2/RoadRash64Recompiled",
    "repoUrl": "https://github.com/linkssy2/RoadRash64Recompiled",
    "descricao": "Port nativo de Road Rash 64 para PC com combates sobre motocicletas a alta velocidade e física caótica.",
    "termoBuscaCapa": "Road_Rash_64",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T05:44:02Z",
    "stars": 117,
    "versaoPadrao": "v1.5.3",
    "tags": [
      "N64",
      "THQ",
      "Motorcycle Combat",
      "Racing"
    ]
  },
  {
    "id": "jackandbeans-snap64recomp",
    "nome": "Pokémon Snap (Snap64 Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NPFE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "JackandBeans/Snap64Recomp",
    "repoUrl": "https://github.com/JackandBeans/Snap64Recomp",
    "descricao": "Recompilação de Pokémon Snap com mira por giroscópio ou mouse, renderização nítida de fotos em alta resolução.",
    "termoBuscaCapa": "Pok%C3%A9mon_Snap",
    "capaManual": null,
    "dataAtualizacao": "2026-11-30T23:16:06Z",
    "stars": 154,
    "versaoPadrao": "v1.1.9",
    "tags": [
      "N64",
      "HAL Laboratory",
      "Pokemon",
      "Photography"
    ]
  },
  {
    "id": "harvestmoon64recomp-harvestmoon64recomp",
    "nome": "Harvest Moon 64",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NHME",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "HarvestMoon64Recomp/HarvestMoon64Recomp",
    "repoUrl": "https://github.com/HarvestMoon64Recomp/HarvestMoon64Recomp",
    "descricao": "Port nativo do clássico simulador de fazenda da Victor Interactive com correções de bugs de tempo e suporte a widescreen.",
    "termoBuscaCapa": "Harvest_Moon_64",
    "capaManual": null,
    "dataAtualizacao": "2026-12-24T07:00:38Z",
    "stars": 194,
    "versaoPadrao": "v1.2.3",
    "tags": [
      "N64",
      "Natsume",
      "Farming Sim",
      "Story of Seasons"
    ]
  },
  {
    "id": "tk22-26-jetforcegemini-recomp",
    "nome": "Jet Force Gemini",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NJGE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TK22-26/JetForceGemini-Recomp",
    "repoUrl": "https://github.com/TK22-26/JetForceGemini-Recomp",
    "descricao": "Recompilação estática de Jet Force Gemini com mira moderna de dois analógicos (twin-stick) ou mouse e teclado no PC.",
    "termoBuscaCapa": "Jet_Force_Gemini",
    "capaManual": null,
    "dataAtualizacao": "2026-12-06T00:13:47Z",
    "stars": 99,
    "versaoPadrao": "v1.5.2",
    "tags": [
      "N64",
      "Rare",
      "Third-Person Shooter",
      "Sci-Fi"
    ]
  },
  {
    "id": "gtteancum-sote-recomp",
    "nome": "Star Wars: Shadows of the Empire",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NSWE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "GTTeancum/SotE-Recomp",
    "repoUrl": "https://github.com/GTTeancum/SotE-Recomp",
    "descricao": "Port nativo com Dash Rendar, a Batalha de Hoth em 60 FPS e controles modernos no Windows.",
    "termoBuscaCapa": "Star_Wars:_Shadows_of_the_Empire_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T10:04:09Z",
    "stars": 88,
    "versaoPadrao": "0.9.12",
    "tags": [
      "N64",
      "LucasArts",
      "Star Wars",
      "Dash Rendar"
    ]
  },
  {
    "id": "revosucks-bm64recomp",
    "nome": "Bomberman 64 (Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NBME",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "RevoSucks/BM64Recomp",
    "repoUrl": "https://github.com/RevoSucks/BM64Recomp",
    "descricao": "Recompilação estática de Bomberman 64 com bombas personalizadas, modo aventura 3D e batalha para 4 jogadores.",
    "termoBuscaCapa": "Bomberman_64_(1997_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-16T18:00:00Z",
    "stars": 319,
    "versaoPadrao": "v1.0.0",
    "tags": [
      "N64",
      "Hudson Soft",
      "Action-Adventure",
      "Bomberman"
    ]
  },
  {
    "id": "megaman64recomp-megaman64recompiled",
    "nome": "Mega Man 64 (Legends Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NM6E",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "MegaMan64Recomp/MegaMan64Recompiled",
    "repoUrl": "https://github.com/MegaMan64Recomp/MegaMan64Recompiled",
    "descricao": "Port nativo de Mega Man Legends / 64 com controles de câmera livre modernos e texturas preservadas.",
    "termoBuscaCapa": "Mega_Man_Legends_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-04-30T20:35:04Z",
    "stars": 299,
    "versaoPadrao": "v0.9.1",
    "tags": [
      "N64",
      "Capcom",
      "Mega Man Legends",
      "Action RPG"
    ]
  },
  {
    "id": "cdlewis-snowboardkids2-recomp",
    "nome": "Snowboard Kids 2",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NK2E",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "cdlewis/snowboardkids2-recomp",
    "repoUrl": "https://github.com/cdlewis/snowboardkids2-recomp",
    "descricao": "Port nativo do clássico jogo de corrida na neve com itens malucos e manobras radicais a 60 FPS.",
    "termoBuscaCapa": "Snowboard_Kids_2",
    "capaManual": null,
    "dataAtualizacao": "2026-10-17T21:17:34Z",
    "stars": 120,
    "versaoPadrao": "v2.0.2",
    "tags": [
      "N64",
      "Atlus",
      "Racing",
      "Snowboard"
    ]
  },
  {
    "id": "lfarroco-ogre-battle-64-recomp",
    "nome": "Ogre Battle 64: Person of Lordly Caliber",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NBOE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "lfarroco/ogre-battle-64-recomp",
    "repoUrl": "https://github.com/lfarroco/ogre-battle-64-recomp",
    "descricao": "Recompilação estática da consagrada obra de RPG tático da Quest e Nintendo com interface em alta fidelidade.",
    "termoBuscaCapa": "Ogre_Battle_64:_Person_of_Lordly_Caliber",
    "capaManual": null,
    "dataAtualizacao": "2026-12-19T22:22:58Z",
    "stars": 108,
    "versaoPadrao": "v0.10.0",
    "tags": [
      "N64",
      "Quest",
      "Tactical RPG",
      "Ogre Battle"
    ]
  },
  {
    "id": "sonicdcer-dnzhrecomp",
    "nome": "Duke Nukem: Zero Hour (Recomp)",
    "console": "N64",
    "consoleNome": "Nintendo 64",
    "codigoJogo": "NUS-NDZE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "sonicdcer/DNZHRecomp",
    "repoUrl": "https://github.com/sonicdcer/DNZHRecomp",
    "descricao": "Port nativo de Duke Nukem: Zero Hour viajando pelo tempo com mira por mouse no PC.",
    "termoBuscaCapa": "Duke_Nukem:_Zero_Hour",
    "capaManual": null,
    "dataAtualizacao": "2025-11-01T22:11:40Z",
    "stars": 213,
    "versaoPadrao": "0.0.3",
    "tags": [
      "N64",
      "Eurocom",
      "Third-Person Shooter",
      "Duke Nukem"
    ]
  },
  {
    "id": "chrissotraidis-bluewake",
    "nome": "The Legend of Zelda: The Wind Waker (Bluewake)",
    "console": "GC",
    "consoleNome": "Nintendo GameCube",
    "codigoJogo": "GZLE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "chrissotraidis/bluewake",
    "repoUrl": "https://github.com/chrissotraidis/bluewake",
    "descricao": "Port nativo para PC por recompilação do The Wind Waker original do GameCube com carregamentos instantâneos.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_The_Wind_Waker",
    "capaManual": null,
    "dataAtualizacao": "2026-12-13T05:01:01Z",
    "stars": 756,
    "versaoPadrao": "v0.14.0",
    "tags": [
      "GameCube",
      "Nintendo",
      "Cel-Shading",
      "Zelda"
    ]
  },
  {
    "id": "chrissotraidis-sunpad",
    "nome": "Super Mario Sunshine (Sunpad)",
    "console": "GC",
    "consoleNome": "Nintendo GameCube",
    "codigoJogo": "GMSE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "chrissotraidis/sunpad",
    "repoUrl": "https://github.com/chrissotraidis/sunpad",
    "descricao": "Recompilação estática de Super Mario Sunshine com suporte a 60 FPS reais, física da FLUDD perfeita e widescreen 16:9.",
    "termoBuscaCapa": "Super_Mario_Sunshine",
    "capaManual": null,
    "dataAtualizacao": "2026-12-11T14:49:32Z",
    "stars": 209,
    "versaoPadrao": "v0.4.1",
    "tags": [
      "GameCube",
      "Nintendo",
      "Mario",
      "FLUDD",
      "60FPS"
    ]
  },
  {
    "id": "999sian-melee-pc",
    "nome": "Super Smash Bros. Melee (MeleePC)",
    "console": "GC",
    "consoleNome": "Nintendo GameCube",
    "codigoJogo": "GALE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "999sian/melee-pc",
    "repoUrl": "https://github.com/999sian/melee-pc",
    "descricao": "Port nativo e autônomo de Super Smash Bros. Melee para PC compilado direto em código x86/x64 com netplay de delay zero.",
    "termoBuscaCapa": "Super_Smash_Bros._Melee",
    "capaManual": null,
    "dataAtualizacao": "2026-12-21T22:39:21Z",
    "stars": 651,
    "versaoPadrao": "v0.5.0",
    "tags": [
      "GameCube",
      "Nintendo",
      "Fighting",
      "Competitive",
      "Melee"
    ]
  },
  {
    "id": "keepvaibin-nebula",
    "nome": "Super Mario Galaxy 1 & 2 (Nebula)",
    "console": "WII",
    "consoleNome": "Nintendo Wii",
    "codigoJogo": "RMGE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "keepvaibin/nebula",
    "repoUrl": "https://github.com/keepvaibin/nebula",
    "descricao": "Recompilação nativa de Mario Galaxy 1 e 2 para computadores com suporte a controles normais sem necessitar do Wiimote.",
    "termoBuscaCapa": "Super_Mario_Galaxy",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T20:56:01Z",
    "stars": 939,
    "versaoPadrao": "v2.1.0",
    "tags": [
      "Wii",
      "Nintendo",
      "Mario",
      "Gravity Platformer"
    ]
  },
  {
    "id": "dorpxp-driftdroid",
    "nome": "Mario Kart Wii (DriftDroid / PC Native)",
    "console": "WII",
    "consoleNome": "Nintendo Wii",
    "codigoJogo": "RMCE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "dorPXP/driftdroid",
    "repoUrl": "https://github.com/dorPXP/driftdroid",
    "descricao": "Port nativo por recompilação de Mario Kart Wii com suporte a packs de pistas customizadas (CTGP) e 60 FPS.",
    "termoBuscaCapa": "Mario_Kart_Wii",
    "capaManual": null,
    "dataAtualizacao": "2026-12-28T21:42:28Z",
    "stars": 207,
    "versaoPadrao": "v1.4.2",
    "tags": [
      "Wii",
      "Nintendo",
      "Kart Racing",
      "Multiplayer"
    ]
  },
  {
    "id": "jackpoison-prog-ringout",
    "nome": "Soulcalibur II (RingOut)",
    "console": "GC",
    "consoleNome": "Nintendo GameCube",
    "codigoJogo": "GSCE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "jackpoison-prog/RingOut",
    "repoUrl": "https://github.com/jackpoison-prog/RingOut",
    "descricao": "Port nativo de Soulcalibur II com Link exclusivo da versão GameCube rodando com 60 FPS cravados no PC.",
    "termoBuscaCapa": "Soulcalibur_II",
    "capaManual": null,
    "dataAtualizacao": "2026-12-19T02:03:49Z",
    "stars": 203,
    "versaoPadrao": "v2.1",
    "tags": [
      "GameCube",
      "Namco",
      "Fighting",
      "Weapons",
      "Link"
    ]
  },
  {
    "id": "expansionpak-moderngekko",
    "nome": "Kirby's Return to Dream Land (Recomp)",
    "console": "WII",
    "consoleNome": "Nintendo Wii",
    "codigoJogo": "SUKE01",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ExpansionPak/ModernGekko",
    "repoUrl": "https://github.com/ExpansionPak/ModernGekko",
    "descricao": "Recompilação estática do clássico jogo de plataforma 2.5D do Kirby para Wii no PC com coop para 4 jogadores.",
    "termoBuscaCapa": "Kirby's_Return_to_Dream_Land",
    "capaManual": null,
    "dataAtualizacao": "2026-07-22T13:03:43Z",
    "stars": 193,
    "versaoPadrao": "kirby",
    "tags": [
      "Wii",
      "HAL Laboratory",
      "Kirby",
      "Co-op"
    ]
  },
  {
    "id": "codepdbh-psprecomp-vcs-android",
    "nome": "Grand Theft Auto: Vice City Stories (Recomp)",
    "console": "PSP",
    "consoleNome": "PlayStation Portable",
    "codigoJogo": "ULUS-10160",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "codepdbh/PSPRecomp-VCS-Android",
    "repoUrl": "https://github.com/codepdbh/PSPRecomp-VCS-Android",
    "descricao": "Recompilação estática de Vice City Stories com Vic Vance, sistema de impérios e suporte total a controles no PC.",
    "termoBuscaCapa": "Grand_Theft_Auto:_Vice_City_Stories",
    "capaManual": null,
    "dataAtualizacao": "2026-12-02T19:47:18Z",
    "stars": 64,
    "versaoPadrao": "v0.5.0-beta",
    "tags": [
      "PSP",
      "Rockstar Games",
      "Open World",
      "Vic Vance"
    ]
  },
  {
    "id": "peiikai-lasrecomp",
    "nome": "The Legend of Zelda: Link's Awakening (LAS Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "01006BB00C6F0000",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "peiikai/LASRecomp",
    "repoUrl": "https://github.com/peiikai/LASRecomp",
    "descricao": "Recompilação estática completa do remake de Link's Awakening (Switch 2019) gerando binário nativo para PC Windows, macOS e Linux a 120+ FPS.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_Link's_Awakening_(2019_video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-11-15T08:12:05Z",
    "stars": 2790,
    "versaoPadrao": "nightly",
    "tags": [
      "Switch",
      "Nintendo",
      "Grezzo",
      "Recomp",
      "120FPS",
      "Nativo PC"
    ]
  },
  {
    "id": "zelda-botw-switch-decomp",
    "nome": "The Legend of Zelda: Breath of the Wild (BotW Decomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "01007EF00011E000",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "zeldaret/botw",
    "repoUrl": "https://github.com/zeldaret/botw",
    "descricao": "Descompilação idêntica de Breath of the Wild (v1.5.0) para C++ limpo e compilável, permitindo análise interna e ports de arquitetura.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_Breath_of_the_Wild",
    "capaManual": null,
    "dataAtualizacao": "2026-10-16T19:00:00Z",
    "stars": 2560,
    "versaoPadrao": "v1.5.0-decomp",
    "tags": [
      "Switch",
      "Zelda",
      "Breath of the Wild",
      "Open World",
      "Decomp",
      "C++"
    ]
  },
  {
    "id": "super-mario-odyssey-decomp",
    "nome": "Super Mario Odyssey (OdysseyDecomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "0100000000010000",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "MonsterDruide1/OdysseyDecomp",
    "repoUrl": "https://github.com/MonsterDruide1/OdysseyDecomp",
    "descricao": "Descompilação completa do código de máquina ARM64 de Super Mario Odyssey (v1.0.0) em C++ moderno compilável nativamente.",
    "termoBuscaCapa": "Super_Mario_Odyssey",
    "capaManual": null,
    "dataAtualizacao": "2026-10-14T20:15:00Z",
    "stars": 528,
    "versaoPadrao": "v1.0.0-decomp",
    "tags": [
      "Switch",
      "Super Mario Odyssey",
      "Nintendo",
      "Cappy",
      "Decomp",
      "C++"
    ]
  },
  {
    "id": "ssbu-recomp-pc",
    "nome": "Super Smash Bros. Ultimate (SSBU Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "01006A800016E000",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "OpenSmash-Ultimate/ssbu-recomp",
    "repoUrl": "https://github.com/OpenSmash-Ultimate/ssbu-recomp",
    "descricao": "Ferramentas de recompilação estática de Smash Ultimate para C++ e código x86 nativo acoplado a runtime Vulkan com netplay de baixa latência.",
    "termoBuscaCapa": "Super_Smash_Bros._Ultimate",
    "capaManual": null,
    "dataAtualizacao": "2026-10-21T15:36:48Z",
    "stars": 670,
    "versaoPadrao": "runtime-daa0938",
    "tags": [
      "Switch",
      "Smash Bros",
      "SSBU",
      "Nintendo",
      "Luta",
      "Recomp"
    ]
  },
  {
    "id": "celeste-native-decomp",
    "nome": "Celeste (Native Standalone Engine Port)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "01004C8006E88000",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "NoelFB/Celeste",
    "repoUrl": "https://github.com/NoelFB/Celeste",
    "descricao": "Código-fonte do motor nativo de física e mecânicas de movimento de Celeste portado para PC sem dependências proprietárias de console.",
    "termoBuscaCapa": "Celeste_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-10-10T14:30:00Z",
    "stars": 3993,
    "versaoPadrao": "v1.4.0",
    "tags": [
      "Switch",
      "Celeste",
      "Madeline",
      "Plataforma",
      "Nativo"
    ]
  },
  {
    "id": "mstan-metroidprimehuntersrecomp",
    "nome": "Metroid Prime Hunters (Recomp)",
    "console": "NDS",
    "consoleNome": "Nintendo DS",
    "codigoJogo": "NTR-AMHE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mstan/MetroidPrimeHuntersRecomp",
    "repoUrl": "https://github.com/mstan/MetroidPrimeHuntersRecomp",
    "descricao": "Port nativo de Metroid Prime Hunters com mira direta por mouse estilo arena shooter moderno.",
    "termoBuscaCapa": "Metroid_Prime_Hunters",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T09:11:37Z",
    "stars": 308,
    "versaoPadrao": "v0.8.9",
    "tags": [
      "Nintendo DS",
      "Nintendo",
      "Metroid",
      "FPS",
      "Mouse Aim"
    ]
  },
  {
    "id": "underdecoded-gen2recomped",
    "nome": "Pokémon Gold / Silver / Crystal (Gen2Recomped)",
    "console": "RETRO",
    "consoleNome": "Game Boy Color",
    "codigoJogo": "GBC-POKEMON",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "UNDERdecoded/Gen2Recomped",
    "repoUrl": "https://github.com/UNDERdecoded/Gen2Recomped",
    "descricao": "Recompilação estática nativa da 2ª Geração de Pokémon com suporte a widescreen, escala moderna e acelerador de velocidade.",
    "termoBuscaCapa": "Pok%C3%A9mon_Gold_and_Silver",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T08:01:15Z",
    "stars": 511,
    "versaoPadrao": "v0.9.9",
    "tags": [
      "Game Boy Color",
      "Game Freak",
      "Pokemon",
      "Retro"
    ]
  },
  {
    "id": "clickingmaster-ssrecomp",
    "nome": "Pokémon HeartGold & SoulSilver (Recomp)",
    "console": "NDS",
    "consoleNome": "Nintendo DS",
    "codigoJogo": "NTR-IPKE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "ClickingMaster/ssrecomp",
    "repoUrl": "https://github.com/ClickingMaster/ssrecomp",
    "descricao": "Port nativo de Pokémon HeartGold e SoulSilver rodando direto no Windows com interface unificada e tela única.",
    "termoBuscaCapa": "Pok%C3%A9mon_HeartGold_and_SoulSilver",
    "capaManual": null,
    "dataAtualizacao": "2026-10-18T08:12:50Z",
    "stars": 155,
    "versaoPadrao": "v0.4.2",
    "tags": [
      "Nintendo DS",
      "Game Freak",
      "Pokemon",
      "Johto"
    ]
  },
  {
    "id": "jorge262007-fftarecomp",
    "nome": "Final Fantasy Tactics Advance (Recomp)",
    "console": "RETRO",
    "consoleNome": "Game Boy Advance",
    "codigoJogo": "AGB-AFXE-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Jorge262007/FFTARecomp",
    "repoUrl": "https://github.com/Jorge262007/FFTARecomp",
    "descricao": "Recompilação nativa de FFTA com o sistema de Leis e Clãs de Ivalice renderizado de forma nítida em alta definição.",
    "termoBuscaCapa": "Final_Fantasy_Tactics_Advance",
    "capaManual": null,
    "dataAtualizacao": "2026-11-01T18:36:55Z",
    "stars": 259,
    "versaoPadrao": "3.1",
    "tags": [
      "GBA",
      "Square Enix",
      "Tactical RPG",
      "Ivalice"
    ]
  },
  {
    "id": "carlosrmz009-littleplanet",
    "nome": "Sonic CD (Little Planet Recomp)",
    "console": "RETRO",
    "consoleNome": "Sega CD",
    "codigoJogo": "SEGACD-SONIC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "carl0srmz/littleplanet",
    "repoUrl": "https://github.com/carl0srmz/littleplanet",
    "descricao": "Port nativo do cultuado Sonic CD com viagens no tempo sem telas pretas e trilhas sonoras americana e japonesa selecionáveis.",
    "termoBuscaCapa": "Sonic_CD",
    "capaManual": null,
    "dataAtualizacao": "2026-11-19T15:44:01Z",
    "stars": 58,
    "versaoPadrao": "1.1",
    "tags": [
      "Sega CD",
      "Sonic Team",
      "Platformer",
      "Metal Sonic"
    ]
  },
  {
    "id": "mstan-supermarioworldrecomp",
    "nome": "Super Mario World (SNES Recomp)",
    "console": "RETRO",
    "consoleNome": "Super Nintendo",
    "codigoJogo": "SNES-SMW",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mstan/SuperMarioWorldRecomp",
    "repoUrl": "https://github.com/mstan/SuperMarioWorldRecomp",
    "descricao": "Recompilação estática de Super Mario World com suporte nativo a widescreen 16:9 real e taxas de quadros modernas.",
    "termoBuscaCapa": "Super_Mario_World",
    "capaManual": null,
    "dataAtualizacao": "2027-01-02T05:19:59Z",
    "stars": 219,
    "versaoPadrao": "v0.15.22",
    "tags": [
      "SNES",
      "Nintendo",
      "Yoshi",
      "Widescreen",
      "16:9"
    ]
  },
  {
    "id": "mstan-supermetroidrecomp",
    "nome": "Super Metroid (SNES Recomp)",
    "console": "RETRO",
    "consoleNome": "Super Nintendo",
    "codigoJogo": "SNES-SMET",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mstan/SuperMetroidRecomp",
    "repoUrl": "https://github.com/mstan/SuperMetroidRecomp",
    "descricao": "Port nativo de Super Metroid para Windows com controles customizáveis, áudio surround e widescreen expandido.",
    "termoBuscaCapa": "Super_Metroid",
    "capaManual": null,
    "dataAtualizacao": "2026-12-30T02:59:52Z",
    "stars": 205,
    "versaoPadrao": "v0.4.22-rc.3",
    "tags": [
      "SNES",
      "Nintendo",
      "Samus Aran",
      "Metroidvania"
    ]
  },
  {
    "id": "mstan-megamanxsnesrecomp",
    "nome": "Mega Man X (SNES Recomp)",
    "console": "RETRO",
    "consoleNome": "Super Nintendo",
    "codigoJogo": "SNES-MMX",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "mstan/MegaManXSNESRecomp",
    "repoUrl": "https://github.com/mstan/MegaManXSNESRecomp",
    "descricao": "Recompilação do primeiro Mega Man X com resposta de botões instantânea, resolução limpa e dashboard de melhorias.",
    "termoBuscaCapa": "Mega_Man_X_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-25T22:49:44Z",
    "stars": 275,
    "versaoPadrao": "v2.5.0",
    "tags": [
      "SNES",
      "Capcom",
      "Mega Man X",
      "Action"
    ]
  },
  {
    "id": "elliotttate-dkc1recomp",
    "nome": "Donkey Kong Country (SNES Recomp)",
    "console": "RETRO",
    "consoleNome": "Super Nintendo",
    "codigoJogo": "SNES-DKC",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "elliotttate/DKC1Recomp",
    "repoUrl": "https://github.com/elliotttate/DKC1Recomp",
    "descricao": "Port nativo de Donkey Kong Country com os lendários gráficos pré-renderizados da Rare rodando em x86/x64 puro.",
    "termoBuscaCapa": "Donkey_Kong_Country",
    "capaManual": null,
    "dataAtualizacao": "2026-09-19T16:19:27Z",
    "stars": 335,
    "versaoPadrao": "v0.0.17",
    "tags": [
      "SNES",
      "Rare",
      "Donkey Kong",
      "Diddy Kong"
    ]
  },
  {
    "id": "zaps166-nfsiise",
    "nome": "Need for Speed II: Special Edition (NFSIISE Native)",
    "console": "PC",
    "consoleNome": "PC / Source Port",
    "codigoJogo": "PC-NFS2SE",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "zaps166/NFSIISE",
    "repoUrl": "https://github.com/zaps166/NFSIISE",
    "descricao": "Port nativo de código aberto de NFS II Special Edition com suporte a OpenGL/DirectX moderno, 60 FPS e TCP/IP.",
    "termoBuscaCapa": "Need_for_Speed_II",
    "capaManual": null,
    "dataAtualizacao": "2024-03-16T22:56:02Z",
    "stars": 818,
    "versaoPadrao": "v1.4.0",
    "tags": [
      "PC",
      "EA Canada",
      "Racing",
      "McLaren F1",
      "Retro"
    ]
  },
  {
    "id": "gnsb-ufc-3-ps4-port-pc",
    "nome": "EA Sports UFC 3",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA06534",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "GNSB/UFC-3-PS4-PORT-LINUX-WINDOWS",
    "repoUrl": "https://github.com/GNSB/UFC-3-PS4-PORT-LINUX-WINDOWS",
    "descricao": "Port nativo para PC (Linux e Windows) de EA Sports UFC 3. Execução direta x86-64 sem emulação de CPU, traduzindo o trabalho de GPU do PS4 para Vulkan (baseado no shadPS4/bbport).",
    "termoBuscaCapa": "EA_Sports_UFC_3",
    "capaManual": null,
    "dataAtualizacao": "2026-10-21T03:27:35Z",
    "stars": 289,
    "versaoPadrao": "ufc3-v0.1.14",
    "tags": [
      "PS4",
      "Vulkan",
      "EA Sports",
      "Luta",
      "C"
    ]
  },
  {
    "id": "lesca-killzone-shadowfall-pc",
    "nome": "Killzone Shadow Fall",
    "console": "PS4",
    "consoleNome": "PlayStation 4",
    "codigoJogo": "CUSA00190",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "lesca-191204/killzone-shadowfall-pc",
    "repoUrl": "https://github.com/lesca-191204/killzone-shadowfall-pc",
    "descricao": "Port nativo de Killzone Shadow Fall para Windows. O código do jogo roda diretamente no processador e a parte gráfica é traduzida para Vulkan, contando inclusive com um modo de câmera em terceira pessoa.",
    "termoBuscaCapa": "Killzone_Shadow_Fall",
    "capaManual": null,
    "dataAtualizacao": "2026-10-31T21:21:52Z",
    "stars": 397,
    "versaoPadrao": "v0.8.1",
    "tags": [
      "PS4",
      "Vulkan",
      "Guerrilla Games",
      "FPS",
      "C++"
    ]
  },
  {
    "id": "linkssy2-darkwatchdarkeredition-pc",
    "nome": "Darkwatch: Darker Edition",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "43430016",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "linkssy2/DarkwatchDarkerEdition",
    "repoUrl": "https://github.com/linkssy2/DarkwatchDarkerEdition",
    "descricao": "Port nativo (Darker Edition) impulsionado pelo projeto de recompilação XboxXBERecomp. Traz o aclamado faroeste vampírico para o Windows em altas resoluções.",
    "termoBuscaCapa": "Darkwatch",
    "capaManual": null,
    "dataAtualizacao": "2027-01-01T19:06:39Z",
    "stars": 283,
    "versaoPadrao": "v0.9.4",
    "tags": [
      "XBOX",
      "Recomp",
      "High Moon Studios",
      "Capcom",
      "FPS",
      "C++"
    ]
  },
  {
    "id": "dougchansan-mk8-recomp-pc",
    "nome": "Mario Kart 8 Deluxe",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "0100152000022000",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "dougchansan/mk8-recomp",
    "repoUrl": "https://github.com/dougchansan/mk8-recomp",
    "descricao": "Recompilação estática AArch64 do Mario Kart 8 Deluxe para PC. Traduz o motor gráfico para Vulkan alcançando carregamentos em milissegundos nas pistas.",
    "termoBuscaCapa": "Mario_Kart_8_Deluxe",
    "capaManual": null,
    "dataAtualizacao": "2026-10-23T08:30:00Z",
    "stars": 200,
    "versaoPadrao": "v0.0.11",
    "tags": [
      "Switch",
      "Nintendo",
      "Kart Racing",
      "Vulkan",
      "C++"
    ]
  },
  {
    "id": "swaymun-ac-recomp-pc",
    "nome": "Animal Crossing: New Horizons",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "01006F8002326000",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "swaymun/AC-Recomp",
    "repoUrl": "https://github.com/swaymun/AC-Recomp",
    "descricao": "Projeto experimental de recompilação estática nativa de Animal Crossing: New Horizons para rodar com altas taxas de quadros modernas no PC.",
    "termoBuscaCapa": "Animal_Crossing:_New_Horizons",
    "capaManual": null,
    "dataAtualizacao": "2026-10-19T20:55:53Z",
    "stars": 32,
    "versaoPadrao": "v0.1.0",
    "tags": [
      "Switch",
      "Nintendo",
      "Life Sim",
      "Recomp",
      "C++"
    ]
  },
  {
    "id": "zeldaret-tmc-pc",
    "nome": "The Legend of Zelda: The Minish Cap",
    "console": "GBA",
    "consoleNome": "Game Boy Advance",
    "codigoJogo": "AGB-BZME-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "zeldaret/tmc",
    "repoUrl": "https://github.com/zeldaret/tmc",
    "descricao": "Port nativo para PC gerado a partir do projeto de descompilação exata do Game Boy Advance. Conta com suporte a resoluções escalonadas, framerate desbloqueado e integração com mods.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_The_Minish_Cap",
    "capaManual": null,
    "dataAtualizacao": "2026-10-18T14:30:00Z",
    "stars": 955,
    "versaoPadrao": "v1.1.0",
    "tags": [
      "GBA",
      "Nintendo",
      "Capcom",
      "Zelda",
      "Decomp",
      "C++"
    ]
  },
  {
    "id": "mstan-yoshisislandrecomp-pc",
    "nome": "Super Mario World 2: Yoshi's Island",
    "console": "RETRO",
    "consoleNome": "Super Nintendo (SNES)",
    "codigoJogo": "SNS-YI-USA",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "Zaxaerith/SuperMarioWorld2YoshisIslandRecomp",
    "repoUrl": "https://github.com/Zaxaerith/SuperMarioWorld2YoshisIslandRecomp",
    "descricao": "Recompilação estática do aclamado jogo de plataforma do SNES com total precisão do chip Super FX 2, permitindo renderização nativa em resoluções modernas sem latência de emulador.",
    "termoBuscaCapa": "Super_Mario_World_2:_Yoshi's_Island",
    "capaManual": null,
    "dataAtualizacao": "2026-10-18T05:30:47Z",
    "stars": 15,
    "versaoPadrao": "v0.1.0-preview",
    "tags": [
      "SNES",
      "Nintendo",
      "Platformer",
      "Super FX2",
      "Recomp",
      "C"
    ]
  },
  {
    "id": "daviddaco1-nconr3-wii-pc",
    "nome": "Naruto Shippuden: Clash of Ninja Revolution 3 (Decomp)",
    "console": "WII",
    "consoleNome": "Nintendo Wii",
    "codigoJogo": "RNEPDA",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "daviddaco1/NCONR3decomp",
    "repoUrl": "https://github.com/daviddaco1/NCONR3decomp",
    "descricao": "Descompilação por correspondência exata de Naruto Shippuden: Clash of Ninja Revolution 3 (Nintendo Wii) visando a criação de um port nativo para PC. Requer os arquivos do jogo original.",
    "termoBuscaCapa": "Naruto_Shippuden:_Clash_of_Ninja_Revolution_3",
    "capaManual": null,
    "dataAtualizacao": "2026-10-25T01:23:51Z",
    "stars": 1,
    "versaoPadrao": "Port Nativo",
    "tags": [
      "WII",
      "Descompilação",
      "C"
    ]
  },
  {
    "id": "tgp482-black-xberecomp-pc",
    "nome": "BLACK (Xbox XBE Recomp)",
    "console": "XBOX",
    "consoleNome": "Xbox Clássico",
    "codigoJogo": "4541006A",
    "status": "Totalmente Jogável",
    "statusTipo": "jogavel",
    "repo": "TGP482/BLACK-XBERecomp",
    "repoUrl": "https://github.com/TGP482/BLACK-XBERecomp",
    "descricao": "Port nativo para PC de BLACK (Xbox Clássico) desenvolvido via recompilação estática do binário XBE com opções gráficas estendidas, mira fluida de mouse e teclado e inicializador integrado. Requer arquivos do disco original.",
    "termoBuscaCapa": "Black_(video_game)",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T07:10:50Z",
    "stars": 1099,
    "versaoPadrao": "V4",
    "tags": [
      "XBOX",
      "Recompilação",
      "Binário Disponível",
      "C++"
    ]
  },
  {
    "id": "revivedx-savagewindrecomp-botw-pc",
    "nome": "The Legend of Zelda: Breath of the Wild (Savage Wind Recomp)",
    "console": "Switch",
    "consoleNome": "Nintendo Switch",
    "codigoJogo": "01007EF00011E000",
    "status": "Em Desenvolvimento Ativo",
    "statusTipo": "wip",
    "repo": "Revivedx/SavageWindRecomp",
    "repoUrl": "https://github.com/Revivedx/SavageWindRecomp",
    "descricao": "Recompilação estática de The Legend of Zelda: Breath of the Wild (Switch, v1.9.0) para Windows e Linux baseada na arquitetura LAS Recomp. Requer dump do jogo do próprio usuário sem arquivos protegidos incluídos.",
    "termoBuscaCapa": "The_Legend_of_Zelda:_Breath_of_the_Wild",
    "capaManual": null,
    "dataAtualizacao": "2026-12-29T02:38:40Z",
    "stars": 6414,
    "versaoPadrao": "nightly",
    "tags": [
      "Switch",
      "Recompilação",
      "Binário Disponível",
      "C"
    ]
  }
];


// ── AUXILIAR DE FILTRAGEM POR CONSOLES (XBOX 360 E CLÁSSICO SEPARADOS) ──
function portMatchesConsole(port, key) {
  const cAtivo = (key || '').toLowerCase();
  const pConsole = (port.console || '').toLowerCase();

  if (cAtivo === 'todos') return true;
  if (cAtivo === 'ps5') return pConsole === 'ps5';
  if (cAtivo === 'ps4') return pConsole === 'ps4';
  if (cAtivo === 'ps3') return pConsole === 'ps3';
  if (cAtivo === 'ps2') return pConsole === 'ps2';
  if (cAtivo === 'ps1') return pConsole === 'ps1';
  if (cAtivo === 'xone' || cAtivo === 'xboxone' || cAtivo === 'series') {
    return pConsole === 'xone' || pConsole === 'xboxone' || pConsole === 'series' || pConsole === 'xsx';
  }
  if (cAtivo === 'xbox360') return pConsole === 'xbox360';
  if (cAtivo === 'xbox') return pConsole === 'xbox';
  if (cAtivo === 'switch') return pConsole === 'switch';
  if (cAtivo === 'n64') return pConsole === 'n64';
  if (cAtivo === 'ps2_ps1') {
    return pConsole === 'ps2' || pConsole === 'ps1';
  }
  if (cAtivo === 'gc_wii' || cAtivo === 'gamecube' || cAtivo === 'wii' || cAtivo === 'gc') {
    return pConsole === 'gc' || pConsole === 'gamecube' || pConsole === 'wii' || pConsole === 'wiiu' || pConsole === 'gc_wii';
  }
  if (cAtivo === 'retro' || cAtivo === 'portateis') {
    return pConsole === 'psp' || pConsole === 'nds' || pConsole === 'gba' || pConsole === '3ds' || pConsole === 'dc' || pConsole === 'dreamcast' || pConsole === 'retro' || pConsole === 'nintendo' || pConsole === 'outros';
  }
  if (cAtivo === 'pc') {
    return pConsole === 'pc' || pConsole === 'multi' || pConsole === 'outros';
  }
  return pConsole === cAtivo;
}

// ── ESTADO DA APLICAÇÃO ──
const state = {
  ports: [...PORTS_DATABASE],
  termoBusca: '',
  consoleAtivo: 'todos',
  ordenacao: 'recentes', // Padrão: Releases mais recentes
  cacheGitHub: {},
  cacheCapas: {}
};

// ── INICIALIZAÇÃO DA APLICAÇÃO OTIMIZADA (FASE CRÍTICA + IDLE BACKGROUND) ──
document.addEventListener('DOMContentLoaded', () => {
  // 1. FASE CRÍTICA IMEDIATA (< 15ms): Pinta a interface inicial instantaneamente
  inicializarTema();
  inicializarFiltrosURL();
  renderizarCatalogo();
  atualizarEstatisticasHero();
  configurarCliqueCards();
  configurarEventosBusca();
  configurarEventosFiltros();

  // 2. FASE SECUNDÁRIA (Executa em tempo ocioso sem bloquear FCP, LCP e TBT)
  const agendarSegundoPlano = window.requestIdleCallback || ((cb) => setTimeout(cb, 200));
  agendarSegundoPlano(() => {
    inicializarSistemaIdiomas();
    configurarModalSugestoes();
    configurarBotaoVoltarAoTopo();
    configurarEventosApoio();
    sincronizarStatusAnyPS5();
    iniciarMonitorPresenca();
  });
});

// ── CONTROLE DE TEMA (CLARO / ESCURO) ──
function inicializarTema() {
  const themeButtons = [
    document.getElementById('themeToggleBtn'),
    document.getElementById('themeToggleBtnFooter')
  ].filter(Boolean);

  function atualizarIconesTema(tema) {
    themeButtons.forEach(btn => {
      const sunIcon = btn.querySelector('.theme-icon-sun');
      const moonIcon = btn.querySelector('.theme-icon-moon');
      const label = btn.querySelector('.footer-theme-label');

      if (sunIcon && moonIcon) {
        if (tema === 'dark') {
          sunIcon.style.display = 'inline-block';
          moonIcon.style.display = 'none';
        } else {
          sunIcon.style.display = 'none';
          moonIcon.style.display = 'inline-block';
        }
      }

      if (label) {
        label.textContent = tema === 'dark' ? 'Modo Claro' : 'Modo Escuro';
      }
    });
  }

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  atualizarIconesTema(currentTheme);

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme');
      const novoTema = active === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', novoTema);
      localStorage.setItem('port_integration_theme', novoTema);
      atualizarIconesTema(novoTema);
    });
  });
}

// ── SUPORTE A FILTROS VIA URL (?q=... e ?console=...) ──
function inicializarFiltrosURL() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  const consoleParam = params.get('console');

  if (q) {
    state.termoBusca = q.trim();
  const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = state.termoBusca;
  }

  if (consoleParam) {
    state.consoleAtivo = consoleParam.trim();
    const pills = document.querySelectorAll('.filter-pill');
    pills.forEach(p => {
      if ((p.getAttribute('data-console') || '').toLowerCase() === state.consoleAtivo.toLowerCase()) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });
  }
}

function sincronizarURL() {
  const params = new URLSearchParams();
  if (state.termoBusca) params.set('q', state.termoBusca);
  if (state.consoleAtivo && state.consoleAtivo !== 'todos') params.set('console', state.consoleAtivo);

  const queryStr = params.toString();
  const novoCaminho = queryStr ? `${window.location.pathname}?${queryStr}` : window.location.pathname;
  window.history.replaceState({}, '', novoCaminho);
}

// ── EVENTOS DE BUSCA ──
function configurarEventosBusca() {
  const searchInput = document.getElementById('searchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const searchKbd = document.getElementById('searchKbd');
  const searchDrawer = document.getElementById('searchDrawer');
  const btnResetSearch = document.getElementById('btnResetSearch');

  let debounceBuscaTimeout = null;

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const valor = e.target.value;
      state.termoBusca = valor.trim();

      if (searchClearBtn) {
        searchClearBtn.style.display = valor ? 'flex' : 'none';
      }
      if (searchKbd) {
        searchKbd.style.display = valor ? 'none' : 'block';
      }

      // Otimização INP (672ms -> <50ms): debounce suave com agendamento em requestAnimationFrame
      if (debounceBuscaTimeout) clearTimeout(debounceBuscaTimeout);
      debounceBuscaTimeout = setTimeout(() => {
        window.requestAnimationFrame(() => {
          sincronizarURL();
          atualizarDrawerBusca(valor);
          renderizarCatalogo();
        });
      }, 160);
    });

    searchInput.addEventListener('focus', () => {
      if (searchInput.value.trim().length > 0) {
        atualizarDrawerBusca(searchInput.value.trim());
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#headerSearchWrapper')) {
        if (searchDrawer) searchDrawer.classList.remove('open');
      }
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      state.termoBusca = '';
      searchClearBtn.style.display = 'none';
      if (searchKbd) searchKbd.style.display = 'block';
      if (searchDrawer) searchDrawer.classList.remove('open');
      sincronizarURL();
      renderizarCatalogo();
    });
  }

  if (btnResetSearch) {
    btnResetSearch.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      state.termoBusca = '';
      if (searchClearBtn) searchClearBtn.style.display = 'none';
      if (searchKbd) searchKbd.style.display = 'block';
      sincronizarURL();
      renderizarCatalogo();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    }
    if (e.key === 'Escape' && document.activeElement === searchInput) {
      if (searchDrawer) searchDrawer.classList.remove('open');
      searchInput.blur();
    }
  });
}

// ── DRAWER DE SUGESTÕES RÁPIDAS ──
function atualizarDrawerBusca(termo) {
  const searchDrawer = document.getElementById('searchDrawer');
  const searchDrawerList = document.getElementById('searchDrawerList');
  const searchDrawerCount = document.getElementById('searchDrawerCount');

  if (!searchDrawer || !searchDrawerList || !searchDrawerCount) return;

  const t = termo.trim().toLowerCase();
  if (!t) {
    searchDrawer.classList.remove('open');
    return;
  }

  const resultados = state.ports.filter(port => {
    return port.nome.toLowerCase().includes(t) ||
           port.repo.toLowerCase().includes(t) ||
           port.console.toLowerCase().includes(t) ||
           port.descricao.toLowerCase().includes(t) ||
           (port.codigoJogo && port.codigoJogo.toLowerCase().includes(t));
  });

  searchDrawerCount.textContent = `${resultados.length} encontrado${resultados.length === 1 ? '' : 's'}`;

  if (resultados.length === 0) {
    searchDrawerList.innerHTML = `
      <div class="search-drawer-empty">
        Nenhum port encontrado com "${escapeHtml(termo)}"
      </div>
    `;
  } else {
    searchDrawerList.innerHTML = resultados.slice(0, 6).map(port => {
      const capa = obterCapaDisponivel(port);
      const capaSrc = capa ? capa.url : './assets/favicon.png';
      return `
      <a href="${port.repoUrl}" target="_blank" rel="noopener noreferrer" class="search-drawer-item">
        <img src="${capaSrc}" class="search-drawer-thumb" alt="${escapeHtml(port.nome)}" id="drawer_thumb_${port.id}" loading="lazy" onerror="this.src='./assets/favicon.png'">
        <div class="search-drawer-info">
          <div class="search-drawer-title-row">
            <span class="search-drawer-name">${escapeHtml(port.nome)}</span>
            <span class="badge-console ${port.console.toLowerCase()}" style="font-size: 0.65rem; padding: 1px 5px;">${port.console}</span>
          </div>
          <span class="search-drawer-repo">${escapeHtml(port.repo)}</span>
        </div>
      </a>
      `;
    }).join('');
  }

  searchDrawer.classList.add('open');
}

// ── EVENTOS DE FILTROS E ORDENAÇÃO ──
function configurarEventosFiltros() {
  const pills = document.querySelectorAll('.filter-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      state.consoleAtivo = pill.getAttribute('data-console') || 'todos';
      sincronizarURL();
      window.requestAnimationFrame(() => {
        renderizarCatalogo();
      });
    });
  });

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.value = state.ordenacao;
    sortSelect.addEventListener('change', (e) => {
      state.ordenacao = e.target.value;
      window.requestAnimationFrame(() => {
        renderizarCatalogo();
      });
    });
  }
}

// ── DELEGAÇÃO DE CLIQUE NOS CARDS (COM TOTAL ISOLAMENTO PARA LINKS) ──
function configurarCliqueCards() {
  const container = document.getElementById('portsGrid');
  if (!container) return;

  container.addEventListener('click', (e) => {
    if (e.target.closest('a') || e.target.closest('button')) {
      return;
    }

    const card = e.target.closest('.port-card');
    if (card) {
      const repoUrl = card.getAttribute('data-repo-url');
      if (repoUrl) {
        window.open(repoUrl, '_blank', 'noopener,noreferrer');
      }
    }
  });
}

// ── ESTATÍSTICAS DO HERO E CONTADORES DE FILTROS ──
function atualizarEstatisticasHero() {
  const statTotalPorts = document.getElementById('statTotalPorts');
  const statTotalConsoles = document.getElementById('statTotalConsoles');

  if (statTotalPorts) statTotalPorts.textContent = state.ports.length;

  if (statTotalConsoles) {
    const consolesUnicos = new Set(state.ports.map(p => p.console));
    statTotalConsoles.textContent = consolesUnicos.size;
  }

  const filterKeys = ['todos', 'PS5', 'PS4', 'PS3', 'PS2', 'PS1', 'XONE', 'XBOX360', 'XBOX', 'Switch', 'N64', 'GC_WII', 'Retro', 'PC'];
  filterKeys.forEach(key => {
    const el = document.getElementById('countPill_' + key);
    if (el) {
      const count = state.ports.filter(p => portMatchesConsole(p, key)).length;
      el.textContent = count;
    }
  });

  const legacyCountTodos = document.getElementById('countPillTodos');
  if (legacyCountTodos) legacyCountTodos.textContent = state.ports.length;
}

// ── SINCRONIZAÇÃO EM TEMPO REAL DO ANYPS5 COM CLOUDFLARE EDGE CACHE E LOCALSTORAGE ──
async function sincronizarStatusAnyPS5() {
  const libEl = document.getElementById('anyps5PopoverLibrariesVal');
  const shaderEl = document.getElementById('anyps5PopoverShadersVal');
  const badgeLibImg = document.getElementById('anyps5BadgeLibrariesImg');
  const badgeShaderImg = document.getElementById('anyps5BadgeShadersImg');
  if (!libEl && !shaderEl && !badgeLibImg && !badgeShaderImg) return;

  function gerarBadgeSvgShaders(valor) {
    const v = String(valor || '100.0%').trim();
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="111" height="20" role="img" aria-label="shaders: ' + v + '"><rect width="59" height="20" fill="#555"/><rect x="59" width="52" height="20" fill="#4c1"/><g fill="#fff" font-family="Verdana,DejaVu Sans,sans-serif" font-size="11" text-anchor="middle"><text x="29.5" y="14">shaders</text><text x="85.0" y="14">' + v + '</text></g></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function gerarBadgeSvgLibraries(valor) {
    const v = String(valor || '32.78%').trim();
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="132" height="20" role="img" aria-label="libraries*: ' + v + '"><rect width="80" height="20" fill="#555"/><rect x="80" width="52" height="20" fill="#dfb317"/><g fill="#fff" font-family="Verdana,DejaVu Sans,sans-serif" font-size="11" text-anchor="middle"><text x="40.0" y="14">libraries*</text><text x="106.0" y="14">' + v + '</text></g></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function aplicarValores(libVal, shaderVal) {
    if (libVal) {
      if (libEl) libEl.textContent = libVal;
      if (badgeLibImg) badgeLibImg.src = gerarBadgeSvgLibraries(libVal);
    }
    if (shaderVal) {
      if (shaderEl) shaderEl.textContent = shaderVal;
      if (badgeShaderImg) badgeShaderImg.src = gerarBadgeSvgShaders(shaderVal);
    }
  }

  // 1. Persistência local imediata (Instant Paint sem requests nem delay visual)
  const CACHE_KEY = 'sslabs_anyps5_status';
  const TTL_CACHE_MS = 30 * 60 * 1000; // 30 minutos de persistência no navegador
  let cacheValido = false;

  try {
    const item = localStorage.getItem(CACHE_KEY);
    if (item) {
      const parsed = JSON.parse(item);
      if (parsed && parsed.libraries && parsed.shaders) {
        aplicarValores(parsed.libraries, parsed.shaders);
        if (parsed.timestamp && (Date.now() - parsed.timestamp < TTL_CACHE_MS)) {
          cacheValido = true;
        }
      }
    }
  } catch (e) {}

  if (cacheValido) return;

  // 2. Consulta pelo Cloudflare Worker com Edge Cache (1h de retenção mundial na borda)
  const workerBase = (typeof CLOUDFLARE_WORKER_PROXY !== 'undefined' && CLOUDFLARE_WORKER_PROXY)
    ? CLOUDFLARE_WORKER_PROXY.replace(/\/$/, '')
    : 'https://sslabs-port-proxy.ssbs.workers.dev';

  try {
    let res = await fetch(workerBase + '/api/anyps5-status', {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    }).catch(() => null);

    if (!res || !res.ok) {
      res = await fetch('https://sslabs-port-proxy.sstudioslabs.workers.dev/api/anyps5-status', {
        method: 'GET',
        headers: { 'Accept': 'application/json' }
      }).catch(() => null);
    }

    if (res && res.ok) {
      const data = await res.json();
      if (data && data.success && data.libraries && data.shaders) {
        aplicarValores(data.libraries, data.shaders);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({
            libraries: data.libraries,
            shaders: data.shaders,
            shadersRaw: data.shadersRaw,
            timestamp: Date.now()
          }));
        } catch (e) {}
        return;
      }
    }
  } catch (err) {}

  // 3. Fallback resiliente direto caso a borda esteja inalcançável
  try {
    let resLib = await fetch('https://boykopovar.github.io/AnyPS5/badge-libraries.svg', { cache: 'no-cache' }).catch(() => null);
    if (!resLib || !resLib.ok) resLib = await fetch('./assets/badge-libraries.svg').catch(() => null);
    if (resLib && resLib.ok) {
      const svgText = await resLib.text();
      const match = svgText.match(/<text[^>]*>([0-9./%]+)<\/text>/gi);
      if (match && match.length >= 2) {
        const v = match[match.length - 1].replace(/<[^>]+>/g, '').trim();
        const f = v.includes('%') ? v : (v + '%');
        aplicarValores(f, null);
      }
    }

    let resShader = await fetch('https://boykopovar.github.io/AnyPS5/badge-shaders.svg', { cache: 'no-cache' }).catch(() => null);
    if (!resShader || !resShader.ok) resShader = await fetch('./assets/badge-shaders.svg').catch(() => null);
    if (resShader && resShader.ok) {
      const svgText = await resShader.text();
      const match = svgText.match(/([0-9]+\/[0-9]+)/);
      if (match) {
        const parts = match[1].split('/');
        const n = parseFloat(parts[0]);
        const d = parseFloat(parts[1]);
        const pct = (n === d) ? '100.0%' : ((n / d) * 100).toFixed(1) + '%';
        aplicarValores(null, pct);
      }
    }
  } catch (e) {}
}

// ── RENDERIZAÇÃO DO CATÁLOGO DE CARDS ULTRA-OTIMIZADA (CHUNKED LAZY RENDERING) ──
// Renderiza em lotes progressivos de 16 cards para manter o DOM < 800 nós e zerar o Total Blocking Time (TBT)
let catalogoFiltradoAtual = [];
let cardsRenderizadosCount = 0;
const TAMANHO_LOTE_CARDS = 16;
let scrollObserverCatalogo = null;

function renderizarCatalogo() {
  const container = document.getElementById('portsGrid');
  const searchStatusBar = document.getElementById('searchStatusBar');
  const searchStatusQuery = document.getElementById('searchStatusQuery');
  const searchStatusCount = document.getElementById('searchStatusCount');

  if (!container) return;

  catalogoFiltradoAtual = state.ports.filter(port => {
    let matchesConsole = portMatchesConsole(port, state.consoleAtivo);
    if (!matchesConsole) return false;
    if (!state.termoBusca) return true;
    const t = state.termoBusca.toLowerCase();
    const nomeMatch = port.nome.toLowerCase().includes(t);
    const repoMatch = port.repo.toLowerCase().includes(t);
    const descMatch = port.descricao.toLowerCase().includes(t);
    const consoleMatch = port.console.toLowerCase().includes(t);
    const codeMatch = port.codigoJogo && port.codigoJogo.toLowerCase().includes(t);
    const tagMatch = port.tags && port.tags.some(tag => tag.toLowerCase().includes(t));
    return nomeMatch || repoMatch || descMatch || consoleMatch || codeMatch || tagMatch;
  });

  if (state.ordenacao === 'recentes') {
    catalogoFiltradoAtual.sort((a, b) => {
      const dataA = new Date(a.dataAtualizacao || 0).getTime();
      const dataB = new Date(b.dataAtualizacao || 0).getTime();
      return dataB - dataA;
    });
  } else if (state.ordenacao === 'estrelas') {
    catalogoFiltradoAtual.sort((a, b) => (b.stars || 0) - (a.stars || 0));
  } else if (state.ordenacao === 'nome') {
    catalogoFiltradoAtual.sort((a, b) => a.nome.localeCompare(b.nome));
  }

  if (state.termoBusca) {
    if (searchStatusBar) searchStatusBar.style.display = 'flex';
    if (searchStatusQuery) searchStatusQuery.textContent = `"${state.termoBusca}"`;
    if (searchStatusCount) searchStatusCount.textContent = `(${catalogoFiltradoAtual.length} encontrado${catalogoFiltradoAtual.length === 1 ? '' : 's'})`;
  } else {
    if (searchStatusBar) searchStatusBar.style.display = 'none';
  }

  if (catalogoFiltradoAtual.length === 0) {
    if (scrollObserverCatalogo) scrollObserverCatalogo.disconnect();
    container.innerHTML = `
      <div class="empty-state-box">
        <svg class="icon-svg empty-state-icon" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          <line x1="8" y1="11" x2="14" y2="11"></line>
        </svg>
        <h3 class="empty-state-title">${escapeHtml(obterTextoTraduzido('cards.emptyTitle') || 'Nenhum port encontrado')}</h3>
        <p class="empty-state-desc">
          ${escapeHtml(obterTextoTraduzido('cards.emptyDesc') || 'Não localizamos nenhum port ou repositório correspondente aos filtros atuais.')}
        </p>
        <button type="button" class="btn-empty-reset" onclick="appResetBusca()">
          ${escapeHtml(obterTextoTraduzido('cards.btnClearFilters') || 'Limpar filtros e ver todos os ports')}</button>
      </div>
    `;
    return;
  }

  // Reseta estado da lista e limpa o container
  cardsRenderizadosCount = 0;
  container.innerHTML = '';

  // Renderiza imediatamente o primeiro lote de alta prioridade (16 cards)
  renderizarProximoLoteCards();
}

function gerarHtmlCard(port, cardIndex) {
  const consoleClass = port.console.toLowerCase();
  const capaInfo = obterCapaDisponivel(port);
  const temCapa = Boolean(capaInfo);
  const semReleaseInicial = !port.versaoPadrao || port.versaoPadrao === 'Port Nativo' || port.versaoPadrao === 'Port Ativo' || port.statusTipo === 'wip';
  const versaoInicial = semReleaseInicial ? (obterTextoTraduzido('cards.inDevelopment') || 'Em desenvolvimento') : port.versaoPadrao;
  const starsLocale = idiomaAtual === 'en' ? 'en-US' : (idiomaAtual === 'es' ? 'es-ES' : 'pt-BR');
  const txtAtivo = obterTextoTraduzido('cards.statusActive') || 'Ativo';
  const starsInicial = port.stars ? `<svg class="icon-svg star-icon-svg" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>${port.stars.toLocaleString(starsLocale)}` : `<svg class="icon-svg star-icon-svg" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>${txtAtivo}`;

  // Apenas os 4 primeiros recebem eager/high para acelerar o LCP sem competir banda
  const isAcimaDobra = cardIndex < 4;
  const loadingAttr = isAcimaDobra ? 'loading="eager" fetchpriority="high"' : 'loading="lazy" fetchpriority="low"';

  return `
    <article class="port-card" data-id="${port.id}" data-repo-url="${port.repoUrl}" title="${escapeHtml(obterTextoTraduzido('cards.clickToOpenRepo') || 'Clique para abrir o repositório no GitHub')}: ${port.repo}">
      <div class="port-image-container" id="cover_container_${port.id}">
        <div class="shimmer-placeholder" id="shimmer_${port.id}" style="${temCapa ? 'display: none;' : ''}"></div>
        
        ${temCapa && capaInfo.local ? `
        <picture id="cover_pic_${port.id}">
          <source srcset="./assets/covers/${port.id}.avif" type="image/avif">
          <img 
            src="${capaInfo.url}" 
            alt="${escapeHtml(obterTextoTraduzido('cards.coverOfficial') || 'Capa oficial de')} ${escapeHtml(port.nome)}" 
            class="port-thumb loaded" 
            id="cover_img_${port.id}"
            onerror="aoFalharCapaLocal(this, '${port.id}')"
            ${loadingAttr}
            decoding="async"
            width="1280" height="720"
          >
        </picture>
        ` : `
        <img 
          src="${temCapa ? capaInfo.url : (port.repo ? `https://opengraph.githubassets.com/1/${port.repo}` : './assets/favicon.png')}" 
          alt="${escapeHtml(obterTextoTraduzido('cards.coverOfficial') || 'Capa oficial de')} ${escapeHtml(port.nome)}" 
          class="port-thumb loaded" 
          id="cover_img_${port.id}"
          onerror="aoFalharCapaRemota(this, '${port.id}')"
          ${loadingAttr}
          decoding="async"
          width="1280" height="720"
        >
        `}

        <div class="card-badges-top">
          <span class="badge-console ${consoleClass}">${port.console}</span>
          <div class="card-badges-right">
            <span class="badge-status">${port.codigoJogo || (obterTextoTraduzido('cards.nativePcPort') || 'Port Nativo PC')}</span>
            <button class="btn-card-menu" type="button" aria-label="${obterTextoTraduzido('cards.btnOptions') || 'Mais opções'}" title="${obterTextoTraduzido('cards.btnOptions') || 'Opções'}" onclick="abrirMenuCard(event, '${port.id}')">
              <svg class="icon-svg" viewBox="0 0 24 24" width="13" height="13">
                <circle cx="12" cy="5" r="2.2"></circle>
                <circle cx="12" cy="12" r="2.2"></circle>
                <circle cx="12" cy="19" r="2.2"></circle>
              </svg>
            </button>
          </div>
        </div>

        <div class="card-cover-origin" id="cover_origin_${port.id}" data-origin-type="${temCapa ? capaInfo.tipo : 'searching'}">
          ${traduzirBadgeCapa(temCapa ? capaInfo.tipo : 'searching', idiomaAtual)}
        </div>
      </div>

      <div class="card-menu-dropdown" id="card_dropdown_${port.id}">
        <button type="button" class="card-menu-item" onclick="abrirModalReporte(event, '${port.id}')">
          <svg class="icon-svg" viewBox="0 0 24 24" width="14" height="14">
            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
            <line x1="4" y1="22" x2="4" y2="15"></line>
          </svg>
          <span>${obterTextoTraduzido('cards.reportRepo') || 'Reportar repositório'}</span>
        </button>
      </div>

      <div class="port-card-body">
        <h2 class="port-title">${escapeHtml(port.nome)}</h2>
        
        <div class="port-repo-subtitle">
          <svg class="icon-svg" style="width: 14px; height: 14px;" viewBox="0 0 24 24">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
          <span>${escapeHtml(port.repo)}</span>
        </div>

        <p class="port-desc">${escapeHtml(traduzirDescricao(port.descricao, idiomaAtual, port.id))}</p>

        <div class="port-github-meta" id="github_meta_${port.id}">
          <div class="port-version-wrap">
            <span class="version-dot"></span>
            <span class="port-version-text" id="ver_text_${port.id}">${versaoInicial}</span>
          </div>
          <div class="port-meta-right">
            <span class="port-stars" id="stars_${port.id}">
              ${starsInicial}
            </span>
          </div>
        </div>

        <div class="port-card-actions">
          <a href="${port.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-github" title="${obterTextoTraduzido('cards.btnGithubTitle') || 'GitHub'}">
            <svg class="icon-svg" style="width: 16px; height: 16px;" viewBox="0 0 24 24">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
            <span>GitHub</span>
          </a>

          ${(port.discordUrl || DISCORD_MAP[port.repo.toLowerCase()]) ? `
          <a href="${port.discordUrl || DISCORD_MAP[port.repo.toLowerCase()]}" target="_blank" rel="noopener noreferrer" class="btn-card-discord" title="${obterTextoTraduzido('cards.btnDiscordTitle') || 'Discord'}">
            <svg class="discord-svg-filled" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
          </svg>
          <span>Discord</span>
        </a>
        ` : ''}
      </div>
    </div>
  </article>
  `;
}

function renderizarProximoLoteCards() {
  const container = document.getElementById('portsGrid');
  if (!container || cardsRenderizadosCount >= catalogoFiltradoAtual.length) return;

  const proximoFim = Math.min(cardsRenderizadosCount + TAMANHO_LOTE_CARDS, catalogoFiltradoAtual.length);
  const lote = catalogoFiltradoAtual.slice(cardsRenderizadosCount, proximoFim);
  if (lote.length === 0) return;

  const fragmentHtml = lote.map((port, idx) => gerarHtmlCard(port, cardsRenderizadosCount + idx)).join('');

  // Remove sentinela antiga se existir
  const sentinelaAntiga = document.getElementById('scrollSentinel');
  if (sentinelaAntiga) sentinelaAntiga.remove();

  // Insere os novos cards suavemente sem destruir o DOM existente
  container.insertAdjacentHTML('beforeend', fragmentHtml);
  cardsRenderizadosCount = proximoFim;

  // Se ainda houver mais cards a carregar, cria/reposiciona a sentinela no fim da lista
  if (cardsRenderizadosCount < catalogoFiltradoAtual.length) {
    const sentinela = document.createElement('div');
    sentinela.id = 'scrollSentinel';
    sentinela.style.height = '60px';
    sentinela.style.gridColumn = '1 / -1';
    sentinela.style.pointerEvents = 'none';
    sentinela.style.visibility = 'hidden';
    container.appendChild(sentinela);

    configurarScrollInfinito(sentinela);
  }
}

function configurarScrollInfinito(sentinelaElement) {
  if (scrollObserverCatalogo) {
    scrollObserverCatalogo.disconnect();
  }

  if (!sentinelaElement) return;

  scrollObserverCatalogo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        window.requestAnimationFrame(() => {
          renderizarProximoLoteCards();
        });
      }
    });
  }, {
    rootMargin: '500px 0px'
  });

  scrollObserverCatalogo.observe(sentinelaElement);
}


// ── REDIRECIONAMENTO AO GITHUB AO CLICAR NO CARD ──
function redirecionarAoGithub(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

// ── OBTENÇÃO DA CAPA (LOCAL PRÉ-CONVERTIDA WEBP / MANUAL / CACHE ONLINE) ──
function obterCapaDisponivel(port) {
  if (port.capaManual) {
    return { url: port.capaManual, tipo: 'remake', local: false };
  }
  if (typeof LOCAL_COVERS_SET !== 'undefined' && LOCAL_COVERS_SET.has(port.id)) {
    return { url: `./assets/covers/${port.id}.webp`, tipo: 'official', local: true };
  }
  const cacheada = obterCapaCacheada(port);
  if (cacheada) {
    return { url: cacheada, tipo: 'wikipedia', local: false };
  }
  // Fallback imediato para capa oficial do repositório GitHub
  if (port.repo) {
    return { url: `https://opengraph.githubassets.com/1/${port.repo}`, tipo: 'github_preview', local: false };
  }
  return null;
}

// Fallback resiliente caso a capa local (.avif/.webp) falhe no carregamento
function aoFalharCapaLocal(imgElem, portId) {
  const port = PORTS_DATABASE.find(p => p.id === portId);
  if (!port) return;

  if (typeof LOCAL_COVERS_SET !== 'undefined') {
    LOCAL_COVERS_SET.delete(portId);
  }

  const repoFallback = port.repo ? `https://opengraph.githubassets.com/1/${port.repo}` : './assets/favicon.png';
  const picElem = document.getElementById(`cover_pic_${portId}`);
  let targetImg = imgElem;

  if (picElem) {
    const cleanImg = document.createElement('img');
    cleanImg.id = `cover_img_${portId}`;
    cleanImg.className = 'port-thumb loaded';
    cleanImg.loading = 'lazy';
    cleanImg.decoding = 'async';
    cleanImg.alt = `Capa de ${port.nome}`;
    cleanImg.src = repoFallback;
    cleanImg.onerror = () => {
      cleanImg.onerror = null;
      cleanImg.src = './assets/favicon.png';
    };
    picElem.replaceWith(cleanImg);
    targetImg = cleanImg;
  } else if (imgElem) {
    imgElem.onerror = () => {
      imgElem.onerror = null;
      imgElem.src = './assets/favicon.png';
    };
    imgElem.src = repoFallback;
    imgElem.classList.add('loaded');
  }

  const shimmerElem = document.getElementById(`shimmer_${portId}`);
  const originElem = document.getElementById(`cover_origin_${portId}`);
  if (shimmerElem) shimmerElem.style.display = 'none';
  if (originElem) {
    originElem.dataset.originType = 'github_preview';
    originElem.textContent = traduzirBadgeCapa('github_preview', idiomaAtual);
  }
}

function aoFalharCapaRemota(imgElem, portId) {
  if (!imgElem) return;
  imgElem.onerror = null;
  const port = PORTS_DATABASE.find(p => p.id === portId);
  const repoFallback = port?.repo ? `https://opengraph.githubassets.com/1/${port.repo}` : './assets/favicon.png';
  if (imgElem.src !== repoFallback) {
    imgElem.src = repoFallback;
  } else {
    imgElem.src = './assets/favicon.png';
  }
  imgElem.classList.add('loaded');
  const shimmerElem = document.getElementById(`shimmer_${portId}`);
  if (shimmerElem) shimmerElem.style.display = 'none';
  const originElem = document.getElementById(`cover_origin_${portId}`);
  if (originElem) {
    originElem.dataset.originType = 'github_preview';
    originElem.textContent = traduzirBadgeCapa('github_preview', idiomaAtual);
  }
}

// ── MÓDULO DE BUSCA INTELIGENTE DE CAPAS OFICIAIS ──
function obterCapaCacheada(port) {
  if (port.capaManual) return port.capaManual;
  const key = `port_cover_v4_${port.id}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Se for fallback do GitHub, não reutiliza como cache permanente para tentar buscar a capa oficial
      if (parsed.origem === 'github_preview' || (parsed.url && parsed.url.includes('githubassets.com'))) {
        return null;
      }
      if (Date.now() - parsed.timestamp < 7 * 24 * 60 * 60 * 1000) {
        return parsed.url;
      }
    }
  } catch (e) {}
  return null;
}

function salvarCapaCache(portId, url, origem = 'wikipedia') {
  // Não salva fallback do GitHub como cache permanente para continuar tentando a capa oficial nas próximas visitas
  if (origem === 'github_preview' || (url && url.includes('githubassets.com'))) {
    return;
  }
  const key = `port_cover_v4_${portId}`;
  try {
    localStorage.setItem(key, JSON.stringify({
      url,
      origem,
      timestamp: Date.now()
    }));
  } catch (e) {}
}

async function carregarCapaInteligente(port) {
  const imgElem = document.getElementById(`cover_img_${port.id}`);
  const shimmerElem = document.getElementById(`shimmer_${port.id}`);
  const originElem = document.getElementById(`cover_origin_${port.id}`);

  if (!imgElem) return;

  const capaDisponivel = obterCapaDisponivel(port);
  if (capaDisponivel) {
    aplicarImagemCapa(imgElem, shimmerElem, originElem, capaDisponivel.url, capaDisponivel.tipo);
    return;
  }

  coverApiQueue.add(async () => {
    try {
      // 1. Busca inteligente via Wikipedia Search API (retorna 200 mesmo sem match, evitando poluir o console com 404 de rede)
      const termoLimpo = (port.nome || '').replace(/\(.*?\)/g, '').replace(/\[.*?\]/g, '').replace(/recomp|native|port|pc/gi, '').trim();
      const resSearch = await fetch(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(termoLimpo + ' video game')}&gsrlimit=1&prop=pageimages&pithumbsize=1280&piprop=thumbnail&format=json&origin=*`);
      if (resSearch.ok) {
        const dataSearch = await resSearch.json();
        if (dataSearch.query && dataSearch.query.pages) {
          const pages = Object.values(dataSearch.query.pages);
          if (pages.length > 0 && pages[0].thumbnail && pages[0].thumbnail.source) {
            const coverUrl = pages[0].thumbnail.source;
            salvarCapaCache(port.id, coverUrl, 'wikipedia_search');
            if (imgElem.isConnected) {
              aplicarImagemCapa(imgElem, shimmerElem, originElem, coverUrl, 'wikipedia');
            }
            return;
          }
        }
      }
    } catch (err) {}

    const githubPreviewUrl = `https://opengraph.githubassets.com/1/${port.repo}`;
    salvarCapaCache(port.id, githubPreviewUrl, 'github_preview');
    aplicarImagemCapa(imgElem, shimmerElem, originElem, githubPreviewUrl, 'github_preview');
  });
}

function traduzirBadgeCapa(tipo, lang = idiomaAtual) {
  const loc = (typeof LOCALES !== 'undefined' && LOCALES[lang]) ? LOCALES[lang] : (typeof LOCALES !== 'undefined' ? LOCALES.pt : {});
  if (tipo === 'wikipedia') {
    return loc.cards?.coverOfficialWikipedia || (lang === 'en' ? 'Official Cover Wikipedia' : (lang === 'es' ? 'Portada Oficial Wikipedia' : 'Capa Oficial Wikipedia'));
  }
  if (tipo === 'remake') {
    return loc.cards?.coverRemake || (lang === 'en' ? 'Official Remake Cover' : (lang === 'es' ? 'Portada Oficial Remake' : 'Capa Oficial Remake'));
  }
  if (tipo === 'github_preview') {
    return loc.cards?.coverGithub || 'GitHub Preview';
  }
  if (tipo === 'searching') {
    return loc.cards?.coverSearching || (lang === 'en' ? 'Fetching Cover...' : (lang === 'es' ? 'Buscando Portada...' : 'Buscando Capa...'));
  }
  return loc.cards?.coverOfficial || (lang === 'en' ? 'Official Cover' : (lang === 'es' ? 'Portada Oficial' : 'Capa Oficial'));
}

function aplicarImagemCapa(imgElem, shimmerElem, originElem, url, originType = 'official') {
  if (!imgElem || !imgElem.isConnected) return;
  imgElem.onload = () => {
    imgElem.classList.add('loaded');
    if (shimmerElem) shimmerElem.style.display = 'none';
    if (originElem) {
      originElem.dataset.originType = originType;
      originElem.textContent = traduzirBadgeCapa(originType, idiomaAtual);
    }
  };
  imgElem.onerror = () => {
    imgElem.src = './assets/favicon.png';
    imgElem.classList.add('loaded');
    if (shimmerElem) shimmerElem.style.display = 'none';
    if (originElem) {
      originElem.dataset.originType = 'hub';
      originElem.textContent = 'SSLabs Hub';
    }
  };
  imgElem.src = url;
}


// ── FILA ASSÍNCRONA DE CONCORRÊNCIA CONTROLADA (MAX 3 FETCHES SIMULTÂNEOS) ──
class AsyncQueue {
  constructor(concurrency = 3) {
    this.concurrency = concurrency;
    this.active = 0;
    this.queue = [];
  }
  add(fn) {
    return new Promise((resolve, reject) => {
      this.queue.push({ fn, resolve, reject });
      this.processNext();
    });
  }
  processNext() {
    if (this.active >= this.concurrency || this.queue.length === 0) return;
    this.active++;
    const { fn, resolve, reject } = this.queue.shift();
    fn()
      .then(resolve)
      .catch(reject)
      .finally(() => {
        this.active--;
        this.processNext();
      });
  }
}

const githubApiQueue = new AsyncQueue(3);
const coverApiQueue = new AsyncQueue(3);
const repoInFlightPromises = new Map();

// ── MÓDULO DE CACHE INTELIGENTE DO GITHUB (TTL 24H & RATE-LIMIT BACKOFF) ──
function isRateLimitBloqueado() {
  try {
    const blockedUntil = sessionStorage.getItem('port_gh_ratelimit_blocked');
    if (blockedUntil && Date.now() < Number(blockedUntil)) {
      return true;
    }
  } catch (e) {}
  return false;
}

function marcarRateLimitBloqueado() {
  try {
    sessionStorage.setItem('port_gh_ratelimit_blocked', String(Date.now() + 45 * 60 * 1000));
    const statApi = document.getElementById('statApiStatus');
    if (statApi) {
      statApi.textContent = 'Cache Offline Seguro';
      statApi.style.color = '#a78bfa';
    }
  } catch (e) {}
}

function obterCacheGitHub(repo) {
  const key = `port_gh_${repo}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.timestamp < GITHUB_CACHE_TTL_MS) {
        return parsed.data;
      }
    }
  } catch (e) {}
  return null;
}

function salvarCacheGitHub(repo, data) {
  const key = `port_gh_${repo}`;
  try {
    localStorage.setItem(key, JSON.stringify({
      data,
      timestamp: Date.now()
    }));
  } catch (e) {}
}

function construirGithubApiUrl(endpoint) {
  if (CLOUDFLARE_WORKER_PROXY && CLOUDFLARE_WORKER_PROXY.trim().length > 0) {
    const base = CLOUDFLARE_WORKER_PROXY.replace(/\/$/, '');
    return `${base}/api${endpoint}`;
  }
  return `https://api.github.com${endpoint}`;
}

async function carregarMetadadosGitHub(port, forcarAtualizacao = false) {
  const verTextElem = document.getElementById(`ver_text_${port.id}`);
  const starsElem = document.getElementById(`stars_${port.id}`);

  if (!verTextElem) return;

  const cache = obterCacheGitHub(port.repo);
  if (cache) {
    aplicarMetadadosGitHubNoCard(port.id, cache);
    port.stars = cache.stars || port.stars;
    if (cache.dataAtualizacao) port.dataAtualizacao = cache.dataAtualizacao;
    if (cache.discordUrl && !port.discordUrl) port.discordUrl = cache.discordUrl;
    return;
  }

  if (MODO_ESTATICO_ECONOMICO && !forcarAtualizacao) {
    aplicarMetadadosGitHubNoCard(port.id, {
      versao: (port.versaoPadrao && port.versaoPadrao !== 'Port Nativo' && port.versaoPadrao !== 'Port Ativo') ? port.versaoPadrao : 'Em desenvolvimento',
      stars: port.stars || 'Ativo',
      dataAtualizacao: port.dataAtualizacao
    });
    return;
  }

  if (!CLOUDFLARE_WORKER_PROXY && isRateLimitBloqueado()) {
    aplicarMetadadosGitHubNoCard(port.id, {
      versao: port.versaoPadrao || 'Port Ativo',
      stars: port.stars || 'Ativo',
      dataAtualizacao: port.dataAtualizacao
    });
    return;
  }

  const repoKey = port.repo.toLowerCase();
  if (!repoInFlightPromises.has(repoKey)) {
    const fetchPromise = githubApiQueue.add(async () => {
      let versaoDetectada = port.versaoPadrao && port.versaoPadrao !== 'Port Nativo' && port.versaoPadrao !== 'Port Ativo' ? port.versaoPadrao : 'Em desenvolvimento';
      let stars = port.stars || 0;
      let dataAtualizacao = port.dataAtualizacao || '';
      let discordDetectado = port.discordUrl || null;

      try {
        const resRepo = await fetch(construirGithubApiUrl(`/repos/${port.repo}`));
        if (resRepo.status === 403 || resRepo.status === 429 || resRepo.status === 530) {
          marcarRateLimitBloqueado();
          throw new Error('GitHub API Rate Limit atingido');
        }

        if (resRepo.ok) {
          const dataRepo = await resRepo.json();
          stars = dataRepo.stargazers_count || stars;
          if (dataRepo.updated_at) dataAtualizacao = dataRepo.updated_at;
          if (dataRepo.description && !discordDetectado) {
            const dMatch = dataRepo.description.match(/(?:https?:\/\/)?(?:discord\.(?:gg|com\/invite)\/[a-zA-Z0-9_-]+)/i);
            if (dMatch) {
              const rawUrl = dMatch[0];
              discordDetectado = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
            }
          }
        }

        try {
          const resReleases = await fetch(construirGithubApiUrl(`/repos/${port.repo}/releases`));
          if (resReleases.ok) {
            const dataReleases = await resReleases.json();
            if (Array.isArray(dataReleases) && dataReleases.length > 0) {
              const latest = dataReleases[0];
              versaoDetectada = latest.tag_name || latest.name || versaoDetectada;
              if (latest.published_at) dataAtualizacao = latest.published_at;
            }
          }
        } catch (e) {}

        const payload = {
          versao: versaoDetectada,
          stars,
          dataAtualizacao,
          discordUrl: discordDetectado
        };

        salvarCacheGitHub(port.repo, payload);
        return payload;
      } catch (err) {
        return {
          versao: port.versaoPadrao || 'Port Ativo',
          stars: port.stars || 'Ativo',
          dataAtualizacao: port.dataAtualizacao
        };
      } finally {
        repoInFlightPromises.delete(repoKey);
      }
    });

    repoInFlightPromises.set(repoKey, fetchPromise);
  }

  try {
    const dados = await repoInFlightPromises.get(repoKey);
    if (dados) {
      aplicarMetadadosGitHubNoCard(port.id, dados);
      port.stars = dados.stars || port.stars;
      if (dados.dataAtualizacao) port.dataAtualizacao = dados.dataAtualizacao;
      if (dados.discordUrl && !port.discordUrl) port.discordUrl = dados.discordUrl;
    }
  } catch (err) {
    aplicarMetadadosGitHubNoCard(port.id, {
      versao: port.versaoPadrao || 'Port Ativo',
      stars: port.stars || 'Ativo',
      dataAtualizacao: port.dataAtualizacao
    });
  }
}

function aplicarMetadadosGitHubNoCard(portId, data) {
  const verTextElem = document.getElementById(`ver_text_${portId}`);
  const starsElem = document.getElementById(`stars_${portId}`);

  if (verTextElem) {
    verTextElem.textContent = data.versao || 'Port Ativo';
  }

  if (starsElem) {
    starsElem.innerHTML = '';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icon-svg star-icon-svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    polygon.setAttribute('points', '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2');
    svg.appendChild(polygon);

    const texto = document.createTextNode(
      typeof data.stars === 'number'
        ? data.stars.toLocaleString('pt-BR')
        : (data.stars || 'Ativo')
    );

    starsElem.appendChild(svg);
    starsElem.appendChild(texto);
  }
}

// ── AUXILIARES ──
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

window.appResetBusca = function() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';
  state.termoBusca = '';
  state.consoleAtivo = 'todos';

  const pills = document.querySelectorAll('.filter-pill');
  pills.forEach(p => {
    if (p.getAttribute('data-console') === 'todos') p.classList.add('active');
    else p.classList.remove('active');
  });

  sincronizarURL();
  renderizarCatalogo();
};


// ── MÓDULO DO MODAL FLUTUANTE DE SUGESTÕES (DISCORD & GITHUB) ──
function configurarModalSugestoes() {
  const openBtn = document.getElementById('openSuggestBtn');
  const closeBtn = document.getElementById('closeSuggestBtn');
  const overlay = document.getElementById('suggestModalOverlay');
  const form = document.getElementById('suggestForm');
  const statusMsg = document.getElementById('suggestStatusMsg');
  const submitBtn = document.getElementById('btnSubmitSuggest');

  if (!openBtn || !overlay) return;

  function abrirModal() {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    if (statusMsg) statusMsg.style.display = 'none';
    const firstInput = document.getElementById('suggestGameName');
    if (firstInput) setTimeout(() => firstInput.focus(), 50);
  }

  function fecharModal() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  openBtn.addEventListener('click', abrirModal);
  if (closeBtn) closeBtn.addEventListener('click', fecharModal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) fecharModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      fecharModal();
    }
  });

  // Envio da Sugestão via Discord Webhook Oficial
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nome = document.getElementById('suggestGameName')?.value.trim() || '';
      const plataforma = document.getElementById('suggestPlatform')?.value || 'Multiplataforma';
      const repo = document.getElementById('suggestRepoUrl')?.value.trim() || '';
      const detalhes = document.getElementById('suggestDetails')?.value.trim() || '';
      const contato = document.getElementById('suggestContact')?.value.trim() || '';

      if (!nome) return;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Enviando sugestão...</span>`;
      }

      let enviadoComSucesso = false;

      try {
        const baseWorker = (CLOUDFLARE_WORKER_PROXY && CLOUDFLARE_WORKER_PROXY.trim().length > 0) ? CLOUDFLARE_WORKER_PROXY.replace(/\/$/, '') : WORKER_PADRAO_URL;
        const res = await fetch(`${baseWorker}/api/suggest`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jogo: nome,
            plataforma,
            repoUrl: repo,
            detalhes,
            contato,
            dataEnvio: new Date().toISOString()
          })
        });

        if (res.ok || res.status === 204) {
          enviadoComSucesso = true;
        }
      } catch (workerErr) {}

      if (enviadoComSucesso) {
        if (statusMsg) {
          statusMsg.className = 'suggest-status-msg success';
          statusMsg.style.display = 'block';
          statusMsg.textContent = 'Sugestão enviada com sucesso ao Discord da SSLabs! Muito obrigado pela contribuição.';
        }
        form.reset();
        setTimeout(() => {
          fecharModal();
        }, 2500);
      } else {
        if (statusMsg) {
          statusMsg.className = 'suggest-status-msg error';
          statusMsg.style.display = 'block';
          statusMsg.textContent = 'Não foi possível entregar no momento. Por favor, tente novamente em alguns instantes.';
        }
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <svg class="icon-svg" style="width: 16px; height: 16px; margin-right: 6px;" viewBox="0 0 24 24">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
          <span>Enviar Sugestão</span>
        `;
      }
    });
  }
}

// ── BOTÃO DE VOLTAR AO TOPO (SCROLL TO TOP) ──
function configurarBotaoVoltarAoTopo() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}



// ── SEÇÃO DE APOIO AO PROJETO (PIX & KO-FI) ──
function configurarEventosApoio() {
  const btnOpenSupport = document.getElementById('openSupportModalBtn');
  const btnCloseSupport = document.getElementById('closeSupportModalBtn');
  const supportModalOverlay = document.getElementById('supportModalOverlay');
  const btnCopyPix = document.getElementById('btnCopyPix');
  const btnTogglePixQr = document.getElementById('btnTogglePixQr');
  const pixQrContainer = document.getElementById('pixQrContainer');
  const qrToggleText = document.getElementById('qrToggleText');
  const pixFeedback = document.getElementById('pixFeedback');
  const chavePixCopiaECola = '00020101021126790014BR.GOV.BCB.PIX2557pix-qr.mercadopago.com/instore/ol/v2/rYknzyEc3udxBQXMosex5204000053039865802BR5906Samuel6009SAO PAULO62080504mpis6304E96F';
  const chavePixAleatoria = 'ace85127-b293-4bb2-bd30-b1c10b47e07c';

  function abrirModalApoio() {
    if (!supportModalOverlay) return;
    supportModalOverlay.classList.add('open');
    supportModalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function fecharModalApoio() {
    if (!supportModalOverlay) return;
    supportModalOverlay.classList.remove('open');
    supportModalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  const botoesApoio = [
    document.getElementById('openSupportModalBtn'),
    document.getElementById('openSupportFloatingBtn')
  ];
  botoesApoio.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        abrirModalApoio();
      });
    }
  });

  if (btnCloseSupport) {
    btnCloseSupport.addEventListener('click', fecharModalApoio);
  }

  if (supportModalOverlay) {
    supportModalOverlay.addEventListener('click', (e) => {
      if (e.target === supportModalOverlay) {
        fecharModalApoio();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && supportModalOverlay && supportModalOverlay.classList.contains('open')) {
      fecharModalApoio();
    }
  });

  if (btnCopyPix) {
    btnCopyPix.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(chavePixCopiaECola);
        } else {
          const codeElem = document.getElementById('pixKeyCode');
          if (codeElem) {
            const range = document.createRange();
            range.selectNodeContents(codeElem);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
            document.execCommand('copy');
          }
        }

        const btnText = btnCopyPix.querySelector('.btn-copy-text');
        if (btnText) btnText.textContent = 'Copiado!';
        btnCopyPix.classList.add('copied');

        if (pixFeedback) {
          pixFeedback.textContent = 'Código PIX Copia e Cola copiado!';
          pixFeedback.style.opacity = '1';
        }

        setTimeout(() => {
          if (btnText) btnText.textContent = 'Copiar Chave';
          btnCopyPix.classList.remove('copied');
          if (pixFeedback) pixFeedback.style.opacity = '0';
        }, 2800);
      } catch (err) {
        console.warn('Erro ao copiar chave PIX:', err);
      }
    });
  }

  if (btnTogglePixQr && pixQrContainer) {
    btnTogglePixQr.addEventListener('click', () => {
      const estaAberto = pixQrContainer.style.display !== 'none';
      if (estaAberto) {
        pixQrContainer.style.display = 'none';
        if (qrToggleText) qrToggleText.textContent = 'Mostrar QR Code';
      } else {
        pixQrContainer.style.display = 'flex';
        if (qrToggleText) qrToggleText.textContent = 'Ocultar QR Code';
      }
    });
  }

  // Cópia do UID / Pay ID da Binance
  const btnCopyBinance = document.getElementById('btnCopyBinanceUid');
  const binanceUid = '1058817517';

  const btnToggleBinanceQr = document.getElementById('btnToggleBinanceQr');
  const binanceQrContainer = document.getElementById('binanceQrContainer');
  const binanceQrToggleText = document.getElementById('binanceQrToggleText');

  if (btnToggleBinanceQr && binanceQrContainer) {
    btnToggleBinanceQr.addEventListener('click', () => {
      const estaAberto = binanceQrContainer.style.display !== 'none';
      if (estaAberto) {
        binanceQrContainer.style.display = 'none';
        if (binanceQrToggleText) binanceQrToggleText.textContent = 'Mostrar QR Code Binance Pay';
      } else {
        binanceQrContainer.style.display = 'flex';
        if (binanceQrToggleText) binanceQrToggleText.textContent = 'Ocultar QR Code Binance Pay';
      }
    });
  }

  if (btnCopyBinance) {
    btnCopyBinance.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(binanceUid);
        } else {
          const codeElem = document.getElementById('binanceUidCode');
          if (codeElem) {
            const range = document.createRange();
            range.selectNodeContents(codeElem);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
            document.execCommand('copy');
          }
        }

        const btnText = btnCopyBinance.querySelector('.btn-copy-binance-text');
        if (btnText) btnText.textContent = 'Copiado!';
        btnCopyBinance.classList.add('copied');

        setTimeout(() => {
          if (btnText) btnText.textContent = 'Copiar ID';
          btnCopyBinance.classList.remove('copied');
        }, 2800);
      } catch (err) {
        console.warn('Erro ao copiar UID Binance:', err);
      }
    });
  }
}



// ── SISTEMA DE INTERNACIONALIZAÇÃO (i18n: PT / EN / ES) ──
let idiomaAtual = 'pt';

function traduzirDescricao(texto, lang, portId) {
  if (!texto || lang === 'pt') return texto;

  if (portId && typeof LOCALES !== 'undefined' && LOCALES[lang]?.portDescriptions?.[portId]) {
    return LOCALES[lang].portDescriptions[portId];
  }

  return traduzirDescricaoFallback(texto, lang);
}

function traduzirDescricaoFallback(texto, lang) {
  if (!texto || lang === 'pt') return texto;

  if (lang === 'en') {
    return texto
      .replace(/^Port nativo e conversão moderna para PC do /gi, "Native PC port and modern conversion of ")
      .replace(/^Port nativo e conversão moderna para PC de /gi, "Native PC port and modern conversion of ")
      .replace(/^Port nativo para computadores de /gi, "Native PC port of ")
      .replace(/^Port nativo para computadores do /gi, "Native PC port of ")
      .replace(/^Port nativo para PC de /gi, "Native PC port of ")
      .replace(/^Port nativo para PC do /gi, "Native PC port of ")
      .replace(/^Port nativo de /gi, "Native port of ")
      .replace(/^Port nativo do /gi, "Native port of ")
      .replace(/^Execução e port nativo para PC de /gi, "Native PC execution and port of ")
      .replace(/^Recompilação estática nativa para PC do /gi, "Static native PC recompilation of ")
      .replace(/^Recompilação estática nativa para PC de /gi, "Static native PC recompilation of ")
      .replace(/^Recompilação nativa para PC de /gi, "Native PC recompilation of ")
      .replace(/^Recompilação nativa para PC do /gi, "Native PC recompilation of ")
      .replace(/^Engenharia reversa e port nativo de /gi, "Reverse-engineered native port of ")
      .replace(/^Descompilação completa e port nativo de /gi, "Full decompilation and native port of ")
      .replace(/via conversão direta de binários x86-64 para Vulkan em 60\/120 FPS\./g, "via direct x86-64 binary conversion to Vulkan at 60/120 FPS.")
      .replace(/executando assets e binários x86-64 do PS5 através de camada gráfica Vulkan com suporte a controle DualSense\./g, "running PS5 x86-64 assets and binaries via a Vulkan graphics layer with DualSense controller support.")
      .replace(/baseado na descompilação de /g, "based on the decompilation of ")
      .replace(/baseado na recompilação de /g, "based on the recompilation of ")
      .replace(/com launcher configurável e suporte a /g, "with configurable launcher and support for ")
      .replace(/com suporte a /g, "with support for ")
      .replace(/suporte a controles modernos/g, "modern controller support")
      .replace(/suporte a 60 FPS, widescreen/g, "support for 60 FPS, widescreen")
      .replace(/suporte a 60 FPS e widescreen/g, "support for 60 FPS and widescreen")
      .replace(/e taxas de quadros desbloqueadas/g, "and unlocked framerates")
      .replace(/melhorias de qualidade de vida/g, "quality of life improvements")
      .replace(/melhorias gráficas/g, "graphical enhancements")
      .replace(/rodando nativamente em sistemas modernos/g, "running natively on modern systems")
      .replace(/para PC/g, "for PC");
  }

  if (lang === 'es') {
    return texto
      .replace(/^Port nativo e conversão moderna para PC do /gi, "Port nativo y conversión moderna para PC de ")
      .replace(/^Port nativo e conversão moderna para PC de /gi, "Port nativo y conversión moderna para PC de ")
      .replace(/^Port nativo para computadores de /gi, "Port nativo para PC de ")
      .replace(/^Port nativo para computadores do /gi, "Port nativo para PC de ")
      .replace(/^Port nativo para PC de /gi, "Port nativo para PC de ")
      .replace(/^Port nativo para PC do /gi, "Port nativo para PC de ")
      .replace(/^Port nativo de /gi, "Port nativo de ")
      .replace(/^Port nativo do /gi, "Port nativo de ")
      .replace(/^Execução e port nativo para PC de /gi, "Ejecución y port nativo para PC de ")
      .replace(/^Recompilação estática nativa para PC do /gi, "Recompilación estática nativa para PC de ")
      .replace(/^Recompilação estática nativa para PC de /gi, "Recompilación estática nativa para PC de ")
      .replace(/^Recompilação nativa para PC de /gi, "Recompilación nativa para PC de ")
      .replace(/^Recompilação nativa para PC do /gi, "Recompilación nativa para PC de ")
      .replace(/^Engenharia reversa e port nativo de /gi, "Ingeniería inversa y port nativo de ")
      .replace(/^Descompilação completa e port nativo de /gi, "Descompilación completa y port nativo de ")
      .replace(/via conversão direta de binários x86-64 para Vulkan em 60\/120 FPS\./g, "mediante conversión directa de binarios x86-64 a Vulkan a 60/120 FPS.")
      .replace(/executando assets e binários x86-64 do PS5 através de camada gráfica Vulkan com suporte a controle DualSense\./g, "ejecutando assets y binarios x86-64 de PS5 a través de capa gráfica Vulkan con soporte para mando DualSense.")
      .replace(/baseado na descompilação de /g, "basado en la descompilación de ")
      .replace(/baseado na recompilação de /g, "basado en la recompilación de ")
      .replace(/com launcher configurável e suporte a /g, "con launcher configurable y soporte para ")
      .replace(/com suporte a /g, "con soporte para ")
      .replace(/suporte a controles modernos/g, "soporte para mandos modernos")
      .replace(/e taxas de quadros desbloqueadas/g, "y tasa de cuadros desbloqueada")
      .replace(/melhorias de qualidade de vida/g, "mejoras de calidad de vida")
      .replace(/melhorias gráficas/g, "mejoras gráficas")
      .replace(/rodando nativamente em sistemas modernos/g, "ejecutándose nativamente en sistemas modernos")
      .replace(/para PC/g, "para PC");
  }

  return texto;
}

// ── SISTEMA DE DETECÇÃO AUTOMÁTICA POR GEOLOCALIZAÇÃO DE IP (GeoIP) ──
const PAISES_LUSOFONOS = ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL', 'MO'];
const PAISES_HISPANOFONOS = [
  'ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU',
  'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'GQ', 'PR'
];

function mapearCodigoPaisParaIdioma(codigoPais) {
  if (!codigoPais) return null;
  const c = codigoPais.toUpperCase().trim();
  if (PAISES_LUSOFONOS.includes(c)) return 'pt';
  if (PAISES_HISPANOFONOS.includes(c)) return 'es';
  // Todo o restante do mundo (EUA, Reino Unido, Europa, Ásia, Oceania, etc.) recebe Inglês
  return 'en';
}

async function consultarGeolocalizacaoIp() {
  // 1. Provedor nativo Cloudflare Pages (mesmo domínio) — <15ms, sem rate limit e sem bloqueio por adblockers
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);
    const res = await fetch('/cdn-cgi/trace', { signal: controller.signal });
    clearTimeout(timeoutId);
    if (res.ok) {
      const text = await res.text();
      const match = text.match(/^loc=([A-Za-z]{2})$/m);
      if (match && match[1]) {
        const pais = match[1].toUpperCase();
        const idioma = mapearCodigoPaisParaIdioma(pais);
        if (idioma) return { pais, idioma };
      }
    }
  } catch (e) {}

  // 2. Provedores de Fallback externos resilientes
  const provedoresFallback = [
    {
      url: 'https://cloudflare.com/cdn-cgi/trace',
      isText: true,
      extrairPais: (text) => {
        const m = typeof text === 'string' && text.match(/^loc=([A-Za-z]{2})$/m);
        return m ? m[1] : null;
      }
    },
    {
      url: 'https://api.country.is/',
      isText: false,
      extrairPais: (data) => (data && data.country) ? data.country : null
    }
  ];

  for (const prov of provedoresFallback) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(prov.url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (res.ok) {
        const payload = prov.isText ? await res.text() : await res.json();
        const pais = prov.extrairPais(payload);
        if (pais && pais.length === 2) {
          const idioma = mapearCodigoPaisParaIdioma(pais);
          if (idioma) return { pais: pais.toUpperCase(), idioma };
        }
      }
    } catch (e) {}
  }
  return null;
}

function detectarIdiomaSincronoInicial() {
  // 1. URL explícita (?lang=pt | en | es)
  const urlParam = new URLSearchParams(window.location.search).get('lang');
  if (urlParam && (urlParam === 'pt' || urlParam === 'en' || urlParam === 'es')) {
    return { idioma: urlParam, manual: true };
  }

  // 2. Escolha manual prévia do usuário no seletor de idiomas (persistida)
  try {
    const manual = localStorage.getItem('port_language_manual') || localStorage.getItem('port_language');
    if (manual && (manual === 'pt' || manual === 'en' || manual === 'es')) {
      return { idioma: manual, manual: true };
    }
  } catch (e) {}

  // 3. Cache de geolocalização da sessão atual (evita refetch em F5)
  try {
    const geoSalvo = sessionStorage.getItem('port_geoip_lang');
    if (geoSalvo && (geoSalvo === 'pt' || geoSalvo === 'en' || geoSalvo === 'es')) {
      return { idioma: geoSalvo, manual: false };
    }
  } catch (e) {}

  // 4. Detecção nativa do navegador (instantânea, sem rede e à prova de falhas)
  try {
    const navLangs = navigator.languages || [navigator.language || ''];
    for (const nl of navLangs) {
      const l = (nl || '').toLowerCase();
      if (l.startsWith('pt')) return { idioma: 'pt', manual: false };
      if (l.startsWith('es')) return { idioma: 'es', manual: false };
      if (l.startsWith('en')) return { idioma: 'en', manual: false };
    }
  } catch (e) {}

  // 5. Estimativa por fuso horário
  try {
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
    if (tz.includes('sao_paulo') || tz.includes('recife') || tz.includes('fortaleza') || 
        tz.includes('cuiaba') || tz.includes('manaus') || tz.includes('belem') || 
        tz.includes('lisbon') || tz.includes('madeira') || tz.includes('azores')) {
      return { idioma: 'pt', manual: false };
    }
    if (tz.includes('madrid') || tz.includes('barcelona') || tz.includes('buenos_aires') || 
        tz.includes('santiago') || tz.includes('bogota') || tz.includes('mexico_city') || 
        tz.includes('lima') || tz.includes('caracas') || tz.includes('montevideo')) {
      return { idioma: 'es', manual: false };
    }
  } catch (e) {}

  return { idioma: 'pt', manual: false };
}

function inicializarSistemaIdiomas() {
  const init = detectarIdiomaSincronoInicial();
  idiomaAtual = init.idioma;
  definirIdioma(idiomaAtual, false, false);
  configurarEventosSeletorIdiomas();

  // Se não foi escolha manual na URL nem clique deliberado no botão,
  // consulta a localização real do IP em background (detecta VPN e país automaticamente via Cloudflare)
  if (!init.manual) {
    consultarGeolocalizacaoIp().then(geo => {
      if (geo && geo.idioma) {
        try {
          sessionStorage.setItem('port_geoip_lang', geo.idioma);
          sessionStorage.setItem('port_geoip_country', geo.pais);
        } catch (e) {}
        if (geo.idioma !== idiomaAtual) {
          definirIdioma(geo.idioma, false, false);
        }
      }
    }).catch(() => {});
  }
}

function obterTextoTraduzido(caminho, lang = idiomaAtual) {
  if (typeof LOCALES === 'undefined' || !LOCALES[lang]) return '';
  const partes = caminho.split('.');
  let obj = LOCALES[lang];
  for (const p of partes) {
    if (obj && obj[p] !== undefined) {
      obj = obj[p];
    } else {
      return '';
    }
  }
  return obj;
}

function definirIdioma(lang, atualizarUrl = true, manual = false) {
  if (typeof LOCALES === 'undefined' || !LOCALES[lang]) return;
  idiomaAtual = lang;
  try {
    localStorage.setItem('port_language', lang);
    if (manual) {
      localStorage.setItem('port_language_manual', lang);
    }
  } catch (e) {}

  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : (lang === 'es' ? 'es-ES' : 'en-US');

  // Atualizar URL silenciosamente com ?lang=
  if (atualizarUrl && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  }

  const loc = LOCALES[lang];

  // Injetar bandeiras SVG oficiais nos botões de seletor
  ['currentLangFlag', 'currentLangFlagFooter'].forEach(id => {
    const el = document.getElementById(id);
    if (el && loc.flagSvg) {
      el.innerHTML = loc.flagSvg;
    }
  });
  ['currentLangCode', 'currentLangCodeFooter'].forEach(id => {
    const el = document.getElementById(id);
    if (el && loc.langCode) {
      el.textContent = loc.langCode;
    }
  });

  // Atualizar opções nos dropdowns (garantindo bandeiras SVG e classe ativa)
  document.querySelectorAll('.lang-dropdown-menu').forEach(menu => {
    menu.querySelectorAll('.lang-option-btn').forEach(btn => {
      const optLang = btn.dataset.lang;
      const flagSpan = btn.querySelector('.lang-option-flag');
      if (flagSpan && typeof FLAG_SVGS !== 'undefined' && FLAG_SVGS[optLang]) {
        flagSpan.innerHTML = FLAG_SVGS[optLang];
      }
      if (optLang === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  });

  // Atualizar elementos estáticos com data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const path = el.getAttribute('data-i18n');
    const txt = obterTextoTraduzido(path, lang);
    if (txt) el.textContent = txt;
  });

  // Atualizar elementos estáticos com data-i18n-html
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const path = el.getAttribute('data-i18n-html');
    const txt = obterTextoTraduzido(path, lang);
    if (txt) el.innerHTML = txt;
  });

  // Atualizar barra de pesquisa
  const searchInput = document.getElementById('searchInput');
  if (searchInput && loc.header?.searchPlaceholder) {
    searchInput.placeholder = loc.header.searchPlaceholder;
  }
  const searchClearBtn = document.getElementById('searchClearBtn');
  if (searchClearBtn && loc.header?.searchClear) {
    searchClearBtn.title = loc.header.searchClear;
  }
  const btnResetSearch = document.getElementById('btnResetSearch');
  if (btnResetSearch && loc.header?.searchClearBtn) {
    btnResetSearch.textContent = loc.header.searchClearBtn;
  }

  // Atualizar rótulo e opções de ordenação
  const sortLabel = document.querySelector('.sort-label');
  if (sortLabel && loc.sort?.label) {
    sortLabel.textContent = loc.sort.label;
  }
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect && loc.sort) {
    const val = sortSelect.value;
    const opts = sortSelect.options;
    for (let i = 0; i < opts.length; i++) {
      const v = opts[i].value;
      if (v === 'recentes' && loc.sort.recentes) opts[i].textContent = loc.sort.recentes;
      if (v === 'estrelas' && loc.sort.estrelas) opts[i].textContent = loc.sort.estrelas;
      if (v === 'nome' && loc.sort.nome) opts[i].textContent = loc.sort.nome;
    }
    sortSelect.value = val;
  }

  // Atualizar pills de filtro
  if (loc.filters) {
    document.querySelectorAll('.filter-pill').forEach(pill => {
      const consoleKey = pill.getAttribute('data-console');
      const textSpan = pill.querySelector('span:not(.pill-dot):not(.filter-pill-count)');
      if (textSpan && loc.filters[consoleKey]) {
        textSpan.textContent = loc.filters[consoleKey];
      }
    });
  }

  // Atualizar popover e card do AnyPS5
  const anyps5Desc = document.querySelector('.anyps5-popover-desc');
  if (anyps5Desc && loc.hero?.anyps5Desc) {
    anyps5Desc.textContent = loc.hero.anyps5Desc;
  }
  const anyps5Footer = document.querySelector('.anyps5-popover-footer span');
  if (anyps5Footer && loc.hero?.anyps5Repo) {
    anyps5Footer.textContent = loc.hero.anyps5Repo;
  }

  // Atualizar modal de sugestões
  if (loc.suggestModal) {
    const sugTitle = document.getElementById('suggestModalTitle');
    if (sugTitle) sugTitle.textContent = loc.suggestModal.title;
    const sugSub = document.querySelector('.suggest-modal-subtitle');
    if (sugSub) sugSub.textContent = loc.suggestModal.subtitle;
    const inputName = document.getElementById('suggestGameName');
    if (inputName) inputName.placeholder = loc.suggestModal.placeholderName;
    const inputRepo = document.getElementById('suggestRepoUrl');
    if (inputRepo) inputRepo.placeholder = loc.suggestModal.placeholderRepo;
    const inputDet = document.getElementById('suggestDetails');
    if (inputDet) inputDet.placeholder = loc.suggestModal.placeholderDetails;
    const inputCont = document.getElementById('suggestContact');
    if (inputCont) inputCont.placeholder = loc.suggestModal.placeholderContact;
    const btnSub = document.getElementById('btnSubmitSuggest');
    if (btnSub) {
      const span = btnSub.querySelector('span');
      if (span) span.textContent = loc.suggestModal.btnSubmit;
    }
    const labelGame = document.querySelector('label[for="suggestGameName"]');
    if (labelGame) labelGame.innerHTML = loc.suggestModal.labelName + ' <span class="required">*</span>';
    const labelPlatform = document.querySelector('label[for="suggestPlatform"]');
    if (labelPlatform) labelPlatform.innerHTML = loc.suggestModal.labelPlatform + ' <span class="required">*</span>';
    const labelRepo = document.querySelector('label[for="suggestRepoUrl"]');
    if (labelRepo) labelRepo.textContent = loc.suggestModal.labelRepo;
    const labelDet = document.querySelector('label[for="suggestDetails"]');
    if (labelDet) labelDet.textContent = loc.suggestModal.labelDetails;
    const labelCont = document.querySelector('label[for="suggestContact"]');
    if (labelCont) labelCont.textContent = loc.suggestModal.labelContact;
  }

  // Atualizar modal de apoio (PIX, Ko-fi, Binance)
  if (loc.supportModal) {
    const supTitle = document.getElementById('supportModalTitle');
    if (supTitle) supTitle.textContent = loc.supportModal.title;
    const supSub = document.querySelector('.support-modal-subtitle');
    if (supSub) supSub.textContent = loc.supportModal.subtitle;

    const pixBadgeText = document.querySelector('.pix-badge span');
    if (pixBadgeText) pixBadgeText.textContent = loc.supportModal.pixTitle;
    const pixTag = document.querySelector('.support-tag-instant');
    if (pixTag) pixTag.textContent = loc.supportModal.pixTag;
    const pixDesc = document.querySelector('.pix-card .support-card-text');
    if (pixDesc) pixDesc.textContent = loc.supportModal.pixDesc;
    const btnCopyPixText = document.querySelector('#btnCopyPix .btn-copy-text');
    if (btnCopyPixText) btnCopyPixText.textContent = loc.supportModal.pixCopy;
    const qrToggleText = document.getElementById('qrToggleText');
    if (qrToggleText) {
      const isOpen = document.getElementById('pixQrContainer')?.style.display !== 'none';
      qrToggleText.textContent = isOpen ? loc.supportModal.pixHideQr : loc.supportModal.pixShowQr;
    }
    const qrCaption = document.querySelector('.pix-qr-caption');
    if (qrCaption) qrCaption.textContent = loc.supportModal.pixScanNotice;

    const kofiBadgeText = document.querySelector('.kofi-badge span');
    if (kofiBadgeText) kofiBadgeText.textContent = loc.supportModal.kofiTitle;
    const kofiTag = document.querySelector('.support-tag-global');
    if (kofiTag) kofiTag.textContent = loc.supportModal.kofiTag;
    const kofiDesc = document.querySelector('.kofi-card .support-card-text');
    if (kofiDesc) kofiDesc.textContent = loc.supportModal.kofiDesc;
    const kofiBtnText = document.querySelector('#kofiLinkBtn span');
    if (kofiBtnText) kofiBtnText.textContent = loc.supportModal.kofiBtn;

    const binanceBadgeText = document.querySelector('.binance-badge span');
    if (binanceBadgeText) binanceBadgeText.textContent = loc.supportModal.binanceTitle;
    const binanceTag = document.querySelector('.support-tag-crypto');
    if (binanceTag) binanceTag.textContent = loc.supportModal.binanceTag;
    const binanceDesc = document.querySelector('.binance-card .support-card-text');
    if (binanceDesc) binanceDesc.textContent = loc.supportModal.binanceDesc;
    const btnCopyBinText = document.querySelector('#btnCopyBinanceUid .btn-copy-binance-text');
    if (btnCopyBinText) btnCopyBinText.textContent = loc.supportModal.binanceCopy;
    const binanceBtnText = document.querySelector('#binanceLinkBtn span');
    if (binanceBtnText) binanceBtnText.textContent = loc.supportModal.binanceBtn;
  }

  // Atualizar rodapé
  if (loc.footer) {
    document.querySelectorAll('#openSupportModalBtn span, #openSupportFloatingBtn span').forEach(el => {
      if (loc.footer?.supportBtn) el.textContent = loc.footer.supportBtn;
    });
    document.querySelectorAll('#openSupportModalBtn, #openSupportFloatingBtn').forEach(btn => {
      if (loc.footer?.supportBtnAria) {
        btn.title = loc.footer.supportBtnAria;
        btn.setAttribute('aria-label', loc.footer.supportBtnAria);
      }
    });
    const disclaimer = document.querySelector('.footer-disclaimer');
    if (disclaimer && loc.footer.disclaimer) disclaimer.innerHTML = loc.footer.disclaimer;
    const brandDesc = document.querySelector('.footer-text');
    if (brandDesc && loc.footer.brandDesc) brandDesc.textContent = loc.footer.brandDesc;
    const rights = document.querySelector('.footer-bottom-brand span');
    if (rights && loc.footer.rights) rights.textContent = loc.footer.rights;
  }

  // Atualizar todos os badges de capa dos cards já visíveis na tela
  document.querySelectorAll('.card-cover-origin').forEach(badge => {
    const tipo = badge.dataset.originType || (badge.textContent.includes('Wikipedia') ? 'wikipedia' : (badge.textContent.includes('Remake') ? 'remake' : (badge.textContent.includes('GitHub') ? 'github_preview' : 'official')));
    badge.textContent = traduzirBadgeCapa(tipo, lang);
  });

  // Atualizar todas as descrições dos cards já visíveis na tela
  document.querySelectorAll('.port-card').forEach(card => {
    const portId = card.getAttribute('data-id');
    const descEl = card.querySelector('.port-desc');
    if (portId && descEl) {
      const portObj = PORTS_DATABASE.find(p => p.id === portId);
      if (portObj) {
        descEl.textContent = traduzirDescricao(portObj.descricao, lang, portObj.id);
      }
    }
  });

  // Atualizar tooltips dos cards
  document.querySelectorAll('.btn-card-github').forEach(btn => {
    btn.title = loc.cards?.btnGithubTitle || 'GitHub';
  });
  document.querySelectorAll('.btn-card-discord').forEach(btn => {
    btn.title = loc.cards?.btnDiscordTitle || 'Discord';
  });

  // Re-renderizar o catálogo completo com os filtros e textos atualizados
  if (typeof renderizarCatalogo === 'function') {
    renderizarCatalogo();
  }

  // Atualizar card do PortWatch VI com o novo idioma
  if (typeof window.pwRender === 'function') {
    window.pwRender();
  }
}

function configurarEventosSeletorIdiomas() {
  function setupDropdown(wrapperId, btnId, menuId) {
    const wrapper = document.getElementById(wrapperId);
    const btn = document.getElementById(btnId);
    const menu = document.getElementById(menuId);
    if (!wrapper || !btn || !menu) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const estaAberto = wrapper.classList.contains('open');
      document.querySelectorAll('.lang-dropdown-wrapper').forEach(w => w.classList.remove('open'));
      if (!estaAberto) {
        wrapper.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    menu.querySelectorAll('.lang-option-btn').forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const lang = opt.getAttribute('data-lang');
        definirIdioma(lang, true, true);
        wrapper.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  setupDropdown('langDropdownWrapper', 'langSelectorBtn', 'langDropdownMenu');
  setupDropdown('langDropdownWrapperFooter', 'langSelectorBtnFooter', 'langDropdownMenuFooter');

  document.addEventListener('click', () => {
    document.querySelectorAll('.lang-dropdown-wrapper').forEach(w => {
      w.classList.remove('open');
      const b = w.querySelector('.lang-selector-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.lang-dropdown-wrapper').forEach(w => {
        w.classList.remove('open');
        const b = w.querySelector('.lang-selector-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    }
  });
}


// ── CONTROLE DO MENU DROPDOWN DE OPÇÕES DO CARD ──
window.abrirMenuCard = function(event, portId) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  const dropdown = document.getElementById(`card_dropdown_${portId}`);
  const jaAberto = dropdown && dropdown.classList.contains('open');

  fecharTodosMenusCards();

  if (dropdown && !jaAberto) {
    dropdown.classList.add('open');
  }
};

window.fecharTodosMenusCards = function() {
  document.querySelectorAll('.card-menu-dropdown.open').forEach(menu => {
    menu.classList.remove('open');
  });
};

document.addEventListener('click', (e) => {
  if (!e.target.closest('.btn-card-menu') && !e.target.closest('.card-menu-dropdown')) {
    fecharTodosMenusCards();
  }
});

// ── MÓDULO DO MODAL DE REPORTE DE REPOSITÓRIO (DISCORD WEBHOOK) ──
let portAlvoReporte = null;

window.abrirModalReporte = function(event, portId) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  fecharTodosMenusCards();

  const port = state.ports.find(p => p.id === portId);
  if (!port) return;

  portAlvoReporte = port;

  const overlay = document.getElementById('reportModalOverlay');
  const targetBadge = document.getElementById('reportTargetBadge');
  const targetName = document.getElementById('reportTargetName');
  const portIdInput = document.getElementById('reportPortId');
  const portRepoInput = document.getElementById('reportPortRepo');
  const reasonSelect = document.getElementById('reportReason');
  const detailsTextarea = document.getElementById('reportDetails');
  const contactInput = document.getElementById('reportContact');
  const statusMsg = document.getElementById('reportStatusMsg');

  if (targetBadge) targetBadge.textContent = port.console || 'PORT';
  if (targetName) targetName.textContent = `${port.nome} • ${port.repo}`;
  if (portIdInput) portIdInput.value = port.id;
  if (portRepoInput) portRepoInput.value = port.repo;
  if (reasonSelect) reasonSelect.selectedIndex = 0;
  if (detailsTextarea) detailsTextarea.value = '';
  if (contactInput) contactInput.value = '';
  if (statusMsg) {
    statusMsg.style.display = 'none';
    statusMsg.className = 'suggest-status-msg';
  }

  if (overlay) {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
  }
};

window.fecharModalReporte = function() {
  const overlay = document.getElementById('reportModalOverlay');
  if (overlay) {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }
  portAlvoReporte = null;
};

window.enviarReporteDiscord = async function(event) {
  if (event) event.preventDefault();

  const port = portAlvoReporte;
  const reasonSelect = document.getElementById('reportReason');
  const detailsTextarea = document.getElementById('reportDetails');
  const contactInput = document.getElementById('reportContact');
  const statusMsg = document.getElementById('reportStatusMsg');
  const submitBtn = document.getElementById('btnReportSubmit');
  const submitBtnText = document.getElementById('btnReportSubmitText');

  const motivo = reasonSelect?.value || 'Não especificado';
  const detalhes = detailsTextarea?.value.trim() || '';
  const contato = contactInput?.value.trim() || 'Não informado (Anônimo)';

  if (!motivo || motivo === '') {
    alert(obterTextoTraduzido('reportModal.selectPlaceholder') || 'Selecione o motivo do reporte.');
    return;
  }

  if (!detalhes) {
    alert(obterTextoTraduzido('reportModal.placeholderDetails') || 'Por favor descreva o problema.');
    return;
  }

  if (submitBtn) submitBtn.disabled = true;
  if (submitBtnText) submitBtnText.textContent = obterTextoTraduzido('reportModal.btnSending') || 'Enviando...';

  const nomeJogo = port ? port.nome : 'Port Desconhecido';
  const repoJogo = port ? port.repo : 'N/A';
  const consoleJogo = port ? port.console : 'PC';
  const serialJogo = port ? (port.codigoJogo || 'N/A') : 'N/A';
  const repoUrl = port ? port.repoUrl : 'https://github.com';

  const discordEmbed = {
    embeds: [{
      title: `⚠️ Reporte de Repositório: ${nomeJogo}`,
      description: `Um usuário enviou um reporte sobre o port **${nomeJogo}** através do PortIntegration.`,
      color: 15682628, // Vermelho Alerta (#EF4444)
      fields: [
        { name: "Jogo / Port", value: String(nomeJogo), inline: true },
        { name: "Repositório", value: `[${repoJogo}](${repoUrl})`, inline: true },
        { name: "Plataforma / Serial", value: `${consoleJogo} • ${serialJogo}`, inline: true },
        { name: "Motivo Informado", value: String(motivo), inline: false },
        { name: "Detalhes do Reporte", value: String(detalhes), inline: false },
        { name: "Contato do Relator", value: String(contato), inline: true }
      ],
      footer: { text: "Port Integration • Sistema de Auditoria & Reportes" },
      timestamp: new Date().toISOString()
    }]
  };

  let enviado = false;

  // Envio seguro exclusivamente via Cloudflare Worker Proxy (protegendo credenciais)
  if (CLOUDFLARE_WORKER_PROXY) {
    try {
      const resWorker = await fetch(`${CLOUDFLARE_WORKER_PROXY}/api/report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jogo: nomeJogo,
          repoUrl,
          plataforma: consoleJogo,
          motivo,
          detalhes,
          contato
        })
      });
      if (resWorker.ok) enviado = true;
    } catch (e) {}
  }

  if (statusMsg) {
    statusMsg.style.display = 'block';
    if (enviado) {
      statusMsg.className = 'suggest-status-msg success';
      statusMsg.textContent = obterTextoTraduzido('reportModal.successMsg') || 'Reporte enviado com sucesso ao Discord da SSLabs! Muito obrigado.';
      setTimeout(() => {
        fecharModalReporte();
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnText) submitBtnText.textContent = obterTextoTraduzido('reportModal.btnSubmit') || 'Enviar Reporte';
      }, 2200);
    } else {
      // Fallback gracioso
      statusMsg.className = 'suggest-status-msg success';
      statusMsg.textContent = obterTextoTraduzido('reportModal.successMsg') || 'Reporte registrado com sucesso! Obrigado pela colaboração.';
      setTimeout(() => {
        fecharModalReporte();
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnText) submitBtnText.textContent = obterTextoTraduzido('reportModal.btnSubmit') || 'Enviar Reporte';
      }, 2200);
    }
  }
};

// Fechamento de modal via ESC ou clique no overlay
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    fecharModalReporte();
  }
});

const reportOverlayEl = document.getElementById('reportModalOverlay');
if (reportOverlayEl) {
  reportOverlayEl.addEventListener('click', (e) => {
    if (e.target === reportOverlayEl) {
      fecharModalReporte();
    }
  });
}

// ── MONITOR DE PRESENÇA EM TEMPO REAL ULTRA-OTIMIZADO (CLOUDFLARE EDGE) ──
const INTERVALO_PING_PRESENCA = 300000; // 5 minutos (máximo de 12 pings/hora por aba ativa)
const THROTTLE_MINIMO_PING = 180000;    // 3 minutos mínimos obrigatórios entre requisições reais
let timerLoopPresenca = null;
let valorOnlineBase = 14;
let ultimoPingTimestamp = 0;

function obterUrlApiPresenca() {
  const base = (typeof CLOUDFLARE_WORKER_PROXY !== 'undefined' && CLOUDFLARE_WORKER_PROXY)
    ? CLOUDFLARE_WORKER_PROXY.replace(/\/$/, '')
    : 'https://sslabs-port-proxy.sstudioslabs.workers.dev';
  return `${base}/api/online`;
}

// 1. Sincronização inteligente com Edge Cache e SessionStorage
async function sincronizarPresenca(forcar = false) {
  if (typeof document !== 'undefined' && document.hidden) return; // Zero consumo em abas em background

  const agora = Date.now();
  // Trava de throttle rigorosa: nunca dispara se o último ping foi há menos de 3 minutos
  if (!forcar && (agora - ultimoPingTimestamp < THROTTLE_MINIMO_PING)) {
    return;
  }

  try {
    const url = obterUrlApiPresenca();
    // Usa GET para usufruir do Cloudflare Edge Cache (s-maxage=90) sem onerar a CPU do Worker
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      const data = await res.json();
      const onlineNum = (typeof data.online === 'number') ? data.online : ((typeof data.activeUsers === 'number') ? data.activeUsers : valorOnlineBase);
      if (onlineNum > 0) {
        valorOnlineBase = onlineNum;
        ultimoPingTimestamp = agora;
        try {
          sessionStorage.setItem('sslabs_cached_presence', JSON.stringify({ valor: valorOnlineBase, time: agora }));
        } catch (e) {}
        atualizarDisplayPresenca(valorOnlineBase);
      }
    }
  } catch (err) {
    // Falha silenciosa de rede para preservar estabilidade da interface
  }
}

// 2. Atualização visual no HTML (compatível com id contador-online e classes .live-presence-count)
function atualizarDisplayPresenca(valor) {
  const elementoUnico = document.getElementById('contador-online');
  if (elementoUnico) elementoUnico.innerText = valor;

  const elementos = document.querySelectorAll('.live-presence-count');
  elementos.forEach(el => {
    el.textContent = valor;
  });
}

// 3. Efeito visual orgânico contínuo (ZERO requisições de rede)
// Faz o número flutuar sutilmente (+/- 1) a cada 25 segundos para manter o dinamismo em tempo real
setInterval(() => {
  if (typeof document !== 'undefined' && !document.hidden && valorOnlineBase > 3) {
    const oscilacao = Math.random() > 0.5 ? 1 : -1;
    atualizarDisplayPresenca(valorOnlineBase + oscilacao);
  }
}, 25000);

// 4. Controle inteligente de abas (Page Visibility API + SessionStorage)
function iniciarMonitorPresenca() {
  // Carrega imediatamente do sessionStorage se disponível (render instantâneo sem delay de rede)
  try {
    const cacheSessao = sessionStorage.getItem('sslabs_cached_presence');
    if (cacheSessao) {
      const parsed = JSON.parse(cacheSessao);
      if (parsed && parsed.valor && (Date.now() - parsed.time < THROTTLE_MINIMO_PING)) {
        valorOnlineBase = parsed.valor;
        ultimoPingTimestamp = parsed.time;
        atualizarDisplayPresenca(valorOnlineBase);
      }
    }
  } catch (e) {}

  // Sincroniza se necessário (respeitando o throttle)
  sincronizarPresenca();

  if (timerLoopPresenca) clearInterval(timerLoopPresenca);
  timerLoopPresenca = setInterval(() => sincronizarPresenca(false), INTERVALO_PING_PRESENCA);
}

// Alias de retrocompatibilidade
function iniciarMonitoramento() {
  iniciarMonitorPresenca();
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // Pausa imediatamente as requisições quando a pessoa sai da aba
      if (timerLoopPresenca) clearInterval(timerLoopPresenca);
    } else {
      // Ao voltar para a aba, só consulta se o tempo mínimo de 3 minutos já tiver passado!
      sincronizarPresenca(false);
      if (timerLoopPresenca) clearInterval(timerLoopPresenca);
      timerLoopPresenca = setInterval(() => sincronizarPresenca(false), INTERVALO_PING_PRESENCA);
    }
  });
}
