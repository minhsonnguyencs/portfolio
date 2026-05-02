import React from "react";

// ─── Remix Icons ─────────────────────────────────────────────────────────────
import {
  RiAndroidFill, RiAndroidLine,
  RiAngularjsFill, RiAngularjsLine,
  RiAppleFill, RiAppleLine,
  RiBlenderFill, RiBlenderLine,
  RiBootstrapFill, RiBootstrapLine,
  RiCentosFill, RiCentosLine,
  RiCss3Fill, RiCss3Line,
  RiFirebaseFill, RiFirebaseLine,
  RiGatsbyFill, RiGatsbyLine,
  RiGithubFill, RiGithubLine,
  RiGitlabFill, RiGitlabLine,
  RiGoogleFill, RiGoogleLine,
  RiHtml5Fill, RiHtml5Line,
  RiJavaFill, RiJavaLine,
  RiJavascriptFill, RiJavascriptLine,
  RiNextjsFill, RiNextjsLine,
  RiNodejsFill, RiNodejsLine,
  RiPhpFill, RiPhpLine,
  RiReactjsFill, RiReactjsLine,
  RiRemixRunFill, RiRemixRunLine,
  RiSupabaseFill, RiSupabaseLine,
  RiSvelteFill, RiSvelteLine,
  RiTailwindCssFill, RiTailwindCssLine,
  RiUbuntuFill, RiUbuntuLine,
  RiVercelFill, RiVercelLine,
  RiVuejsFill, RiVuejsLine,
  RiWindowsFill, RiWindowsLine,
  RiWordpressFill, RiWordpressLine,
} from "react-icons/ri";

// ─── BoxIcons ─────────────────────────────────────────────────────────────────
import {
  BiLogoAmazon, BiLogoAndroid, BiLogoAngular, BiLogoApple, BiLogoAws,
  BiLogoBlender, BiLogoBootstrap, BiLogoCPlusPlus, BiLogoCss3, BiLogoDevTo,
  BiLogoDigitalocean, BiLogoDiscord, BiLogoDjango, BiLogoDocker, BiLogoDrupal,
  BiLogoFigma, BiLogoFirebase, BiLogoFlask, BiLogoFlutter, BiLogoGit,
  BiLogoGithub, BiLogoGitlab, BiLogoGoLang, BiLogoGoogleCloud, BiLogoGraphql,
  BiLogoHeroku, BiLogoHtml5, BiLogoJava, BiLogoJavascript, BiLogoJoomla,
  BiLogoJquery, BiLogoKubernetes, BiLogoLess, BiLogoMagento, BiLogoMongodb,
  BiLogoNetlify, BiLogoNodejs, BiLogoPhp, BiLogoPostgresql, BiLogoPython,
  BiLogoReact, BiLogoRedux, BiLogoSass, BiLogoShopify, BiLogoSketch,
  BiLogoSpringBoot, BiLogoStackOverflow, BiLogoStripe, BiLogoTailwindCss,
  BiLogoTypescript, BiLogoUnity, BiLogoVisualStudio, BiLogoVuejs,
  BiLogoWindows, BiLogoWordpress,
} from "react-icons/bi";

// ─── Font Awesome ─────────────────────────────────────────────────────────────
import {
  FaAndroid, FaAngular, FaApple, FaAws, FaBitbucket, FaBootstrap, FaCentos,
  FaCss3Alt, FaCss3, FaDigitalOcean, FaDocker, FaDrupal, FaErlang, FaFedora,
  FaFigma, FaGitAlt, FaGit, FaGithub, FaGithubAlt, FaGitkraken, FaGitlab,
  FaGoogleDrive, FaHtml5, FaJava, FaJenkins, FaJira, FaLess, FaLinux,
  FaMagento, FaNodeJs, FaPhp, FaPython, FaRaspberryPi, FaReact, FaRust,
  FaSass, FaShopify, FaSketch, FaStripe, FaSwift, FaUbuntu, FaUnity,
  FaVuejs, FaWindows, FaWordpress,
} from "react-icons/fa";

// ─── Simple Icons ─────────────────────────────────────────────────────────────
import {
  // Languages
  SiAssemblyscript, SiClojure, SiCplusplus, SiCrystal, SiDart, SiElixir,
  SiErlang, SiFsharp, SiGo, SiHaskell, SiJavascript, SiKotlin, SiLua,
  SiOcaml, SiPerl, SiPhp, SiPython, SiR, SiRuby, SiRust, SiScala, SiSwift,
  SiTypescript, SiZig,
  // Frontend Frameworks
  SiAngular, SiAstro, SiBackbonedotjs, SiEmberdotjs, SiGatsby, SiNextdotjs,
  SiNuxtdotjs, SiPreact, SiQwik, SiReact, SiRemix, SiSolid, SiSvelte,
  SiVuedotjs,
  // Backend Frameworks
  SiAdonisjs, SiBun, SiCakephp, SiCodeigniter, SiDeno, SiDjango, SiExpress,
  SiFastapi, SiFastify, SiFlask, SiKtor, SiLaravel, SiNestjs, SiNodedotjs,
  SiPhoenixframework, SiQuarkus, SiRubyonrails, SiSpring, SiSpringboot,
  SiSymfony,
  // Mobile
  SiCapacitor, SiExpo, SiFlutter, SiIonic,
  // Databases & Storage
  SiAmazondynamodb, SiAmazonrds, SiAmazonredshift, SiApachecassandra,
  SiApachecouchdb, SiCockroachlabs, SiFauna, SiFirebase, SiInfluxdb,
  SiMariadb, SiMongodb, SiMysql, SiNeo4J, SiPlanetscale, SiPostgresql,
  SiRedis, SiSqlite, SiSupabase, SiSurrealdb, SiTurso, SiUpstash,
  // DevOps & Infrastructure
  SiAnsible, SiArgo, SiCircleci, SiContainerd, SiDocker, SiGithubactions,
  SiHelm, SiJenkins, SiKubernetes, SiPacker, SiPuppet, SiRancher,
  SiSpinnaker, SiTerraform, SiTravisci, SiVagrant,
  // Cloud
  SiAmazon, SiAmazonwebservices, SiAwsamplify, SiAwslambda, SiCloudflare,
  SiCloudflareworkers, SiDigitalocean, SiFlydotio, SiGooglecloud, SiHeroku,
  SiHetzner, SiNetlify, SiRailway, SiRender, SiVercel, SiVultr,
  // API & Integration
  SiApollographql, SiEnvoyproxy, SiGraphql, SiIstio, SiOpentelemetry,
  SiSwagger, SiTrpc,
  // Version Control & Collaboration
  SiBitbucket, SiGit, SiGitbook, SiGitea, SiGithub, SiGithubcopilot,
  SiGitkraken, SiGitlab, SiGitpod, SiMercurial,
  // Build Tools & Bundlers
  SiBabel, SiComposer, SiEsbuild, SiGradle, SiApachemaven, SiRollupdotjs,
  SiSwc, SiTurbo, SiTurborepo, SiVite, SiWebpack,
  // Testing
  SiCucumber, SiCypress, SiJest, SiPuppeteer, SiSelenium, SiStorybook,
  SiTestinglibrary, SiVitest,
  // CSS & UI Libraries
  SiAntdesign, SiBulma, SiBootstrap, SiChakraui, SiFramer, SiMaterialdesign,
  SiMaterialdesignicons, SiMui, SiRadixui, SiSass, SiShadcnui,
  SiStyledcomponents, SiTailwindcss,
  // AI / ML / Data Science
  SiAnaconda, SiAnthropic, SiApacheairflow, SiApacheflink, SiApachehadoop,
  SiApachespark, SiDatabricks, SiGeopandas, SiGooglecolab, SiHuggingface,
  SiJupyter, SiKeras, SiLangchain, SiNumpy, SiOllama, SiOpenai, SiOpencv,
  SiPandas, SiPolars, SiPytorch, SiScikitlearn, SiTensorflow,
  // Message Queues & Streaming
  SiApachekafka, SiApachepulsar, SiNatsdotio, SiRabbitmq,
  // Observability & Monitoring
  SiDatadog, SiDynatrace, SiElasticsearch, SiGrafana, SiKibana, SiLogstash,
  SiNewrelic, SiPrometheus, SiSentry, SiSonarcloud, SiSonarqube,
  // Editors & IDEs
  SiAndroidstudio, SiDatagrip, SiGoland, SiIntellijidea, SiNeovim,
  SiPhpstorm, SiPycharm, SiRider, SiRstudioide, SiSublimetext, SiVim,
  SiWebstorm, SiXcode,
  // Security & Auth
  SiAuth0, SiHashicorp, SiKeycloak, SiLetsencrypt, SiOkta, SiOpenssl,
  // Payments & Communication
  SiPaypal, SiResend, SiSendgrid, SiStripe, SiTwilio,
  // Web Servers & CMS
  SiApache, SiApachetomcat, SiCaddy, SiContentful, SiCraftcms, SiDirectus,
  SiDrupal, SiMagento, SiMeilisearch, SiNginx, SiPrismic, SiSanity,
  SiShopify, SiStoryblok, SiStrapi, SiWordpress, SiWoocommerce,
  // OS & Platforms
  SiAlmalinux, SiAlpinedotjs, SiAlpinelinux, SiAndroid, SiArchlinux,
  SiCentos, SiDebian, SiFedora, SiFreebsd, SiKalilinux, SiLinux, SiNixos,
  SiRaspberrypi, SiRockylinux, SiUbuntu,
  // Blockchain & Web3
  SiCardano, SiEthereum, SiIpfs, SiPolygon, SiRipple, SiSolidity,
  // Game Dev & 3D
  SiBlender, SiGodotengine, SiThreedotjs, SiUnity, SiUnrealengine,
  // Design Tools
  SiAdobeaftereffects, SiAdobeillustrator, SiAdobephotoshop,
  SiAdobepremierepro, SiAdobexd, SiDavinciresolve, SiFigma, SiInvision,
  SiMiro, SiSketch,
  // Package Managers
  SiHomebrew, SiNpm, SiPnpm, SiPoetry, SiYarn,
  // ORM & Query Builders
  SiDrizzle, SiHasura, SiHibernate, SiMongoose, SiPrisma, SiReactivex,
  SiSequelize, SiTypeorm,
  // Cross-platform Runtime
  SiElectron, SiTauri, SiWebassembly,
  // Realtime & Backend-as-a-Service
  SiAppwrite, SiSocketdotio,
  // Search
  SiAlgolia,
  // Collaboration & Productivity
  SiDiscord, SiDevdotto, SiInsomnia, SiJira, SiLinear, SiNotion, SiPostman,
  SiRetool, SiSlack,
  // Misc Monitoring / Infra
  SiChartdotjs, SiObservable, SiRedhat, SiRedhatopenshift,
} from "react-icons/si";

// ─── VS Code Icons ────────────────────────────────────────────────────────────
import {
  VscAzure, VscAzureDevops, VscGithub, VscGithubAction,
  VscTerminalDebian, VscTerminalLinux, VscTerminalUbuntu,
} from "react-icons/vsc";

// ─── Devicons ─────────────────────────────────────────────────────────────────
import {
  DiAndroid, DiAngularSimple, DiApple, DiAws, DiBitbucket, DiBootstrap,
  DiClojure, DiCss3, DiDart, DiDebian, DiDigitalOcean, DiDjango, DiDocker,
  DiDrupal, DiErlang, DiFirebase, DiFsharp, DiGit, DiGithub, DiGo,
  DiGoogleAnalytics, DiGoogleCloudPlatform, DiHaskell, DiHeroku, DiHtml5,
  DiJava, DiJavascript, DiJenkins, DiJira, DiJqueryLogo, DiLinux, DiMagento,
  DiMongodb, DiMysql, DiNginx, DiNodejs, DiPerl, DiPhp, DiPostgresql,
  DiPython, DiReact, DiRedis, DiRuby, DiRust, DiSass, DiScala, DiSwift,
  DiTravis, DiUbuntu, DiUnitySmall, DiWindows, DiWordpress,
} from "react-icons/di";

// ─── Ant Design Icons ─────────────────────────────────────────────────────────
import {
  AiFillAndroid, AiFillApple, AiFillGithub, AiFillGitlab, AiFillHtml5,
  AiFillWindows, AiOutlineAndroid, AiOutlineApple, AiOutlineDocker,
  AiOutlineGithub, AiOutlineGitlab, AiOutlineHtml5, AiOutlineJavaScript,
  AiOutlineJava, AiOutlineKubernetes, AiOutlineLinux, AiOutlinePython,
  AiOutlineRuby, AiOutlineWindows,
} from "react-icons/ai";

// ─── Registry ─────────────────────────────────────────────────────────────────
type IconComponent = React.ComponentType<{ color?: string; size?: number | string }>;

const ICON_MAP: Record<string, IconComponent> = {
  // ── Remix Icons ──
  RiAndroidFill, RiAndroidLine, RiAngularjsFill, RiAngularjsLine,
  RiAppleFill, RiAppleLine, RiBlenderFill, RiBlenderLine,
  RiBootstrapFill, RiBootstrapLine, RiCentosFill, RiCentosLine,
  RiCss3Fill, RiCss3Line, RiFirebaseFill, RiFirebaseLine,
  RiGatsbyFill, RiGatsbyLine, RiGithubFill, RiGithubLine,
  RiGitlabFill, RiGitlabLine, RiGoogleFill, RiGoogleLine,
  RiHtml5Fill, RiHtml5Line, RiJavaFill, RiJavaLine,
  RiJavascriptFill, RiJavascriptLine, RiNextjsFill, RiNextjsLine,
  RiNodejsFill, RiNodejsLine, RiPhpFill, RiPhpLine,
  RiReactjsFill, RiReactjsLine, RiRemixRunFill, RiRemixRunLine,
  RiSupabaseFill, RiSupabaseLine, RiSvelteFill, RiSvelteLine,
  RiTailwindCssFill, RiTailwindCssLine, RiUbuntuFill, RiUbuntuLine,
  RiVercelFill, RiVercelLine, RiVuejsFill, RiVuejsLine,
  RiWindowsFill, RiWindowsLine, RiWordpressFill, RiWordpressLine,

  // ── BoxIcons ──
  BiLogoAmazon, BiLogoAndroid, BiLogoAngular, BiLogoApple, BiLogoAws,
  BiLogoBlender, BiLogoBootstrap, BiLogoCPlusPlus, BiLogoCss3, BiLogoDevTo,
  BiLogoDigitalocean, BiLogoDiscord, BiLogoDjango, BiLogoDocker, BiLogoDrupal,
  BiLogoFigma, BiLogoFirebase, BiLogoFlask, BiLogoFlutter, BiLogoGit,
  BiLogoGithub, BiLogoGitlab, BiLogoGoLang, BiLogoGoogleCloud, BiLogoGraphql,
  BiLogoHeroku, BiLogoHtml5, BiLogoJava, BiLogoJavascript, BiLogoJoomla,
  BiLogoJquery, BiLogoKubernetes, BiLogoLess, BiLogoMagento, BiLogoMongodb,
  BiLogoNetlify, BiLogoNodejs, BiLogoPhp, BiLogoPostgresql, BiLogoPython,
  BiLogoReact, BiLogoRedux, BiLogoSass, BiLogoShopify, BiLogoSketch,
  BiLogoSpringBoot, BiLogoStackOverflow, BiLogoStripe, BiLogoTailwindCss,
  BiLogoTypescript, BiLogoUnity, BiLogoVisualStudio, BiLogoVuejs,
  BiLogoWindows, BiLogoWordpress,

  // ── Font Awesome ──
  FaAndroid, FaAngular, FaApple, FaAws, FaBitbucket, FaBootstrap, FaCentos,
  FaCss3Alt, FaCss3, FaDigitalOcean, FaDocker, FaDrupal, FaErlang, FaFedora,
  FaFigma, FaGitAlt, FaGit, FaGithub, FaGithubAlt, FaGitkraken, FaGitlab,
  FaGoogleDrive, FaHtml5, FaJava, FaJenkins, FaJira, FaLess, FaLinux,
  FaMagento, FaNodeJs, FaPhp, FaPython, FaRaspberryPi, FaReact, FaRust,
  FaSass, FaShopify, FaSketch, FaStripe, FaSwift, FaUbuntu, FaUnity,
  FaVuejs, FaWindows, FaWordpress,

  // ── Simple Icons — Languages ──
  SiAssemblyscript, SiClojure, SiCplusplus, SiCrystal, SiDart, SiElixir,
  SiErlang, SiFsharp, SiGo, SiHaskell, SiJavascript, SiKotlin, SiLua,
  SiOcaml, SiPerl, SiPhp, SiPython, SiR, SiRuby, SiRust, SiScala, SiSwift,
  SiTypescript, SiZig,

  // ── Simple Icons — Frontend Frameworks ──
  SiAngular, SiAstro, SiBackbonedotjs, SiEmberdotjs, SiGatsby, SiNextdotjs,
  SiNuxtdotjs, SiPreact, SiQwik, SiReact, SiRemix, SiSolid, SiSvelte,
  SiVuedotjs,

  // ── Simple Icons — Backend Frameworks ──
  SiAdonisjs, SiBun, SiCakephp, SiCodeigniter, SiDeno, SiDjango, SiExpress,
  SiFastapi, SiFastify, SiFlask, SiKtor, SiLaravel, SiNestjs, SiNodedotjs,
  SiPhoenixframework, SiQuarkus, SiRubyonrails, SiSpring, SiSpringboot,
  SiSymfony,

  // ── Simple Icons — Mobile ──
  SiCapacitor, SiExpo, SiFlutter, SiIonic,

  // ── Simple Icons — Databases ──
  SiAmazondynamodb, SiAmazonrds, SiAmazonredshift, SiApachecassandra,
  SiApachecouchdb, SiCockroachlabs, SiFauna, SiFirebase, SiInfluxdb,
  SiMariadb, SiMongodb, SiMysql, SiNeo4J, SiPlanetscale, SiPostgresql,
  SiRedis, SiSqlite, SiSupabase, SiSurrealdb, SiTurso, SiUpstash,

  // ── Simple Icons — DevOps ──
  SiAnsible, SiArgo, SiCircleci, SiContainerd, SiDocker, SiGithubactions,
  SiHelm, SiJenkins, SiKubernetes, SiPacker, SiPuppet, SiRancher,
  SiSpinnaker, SiTerraform, SiTravisci, SiVagrant,

  // ── Simple Icons — Cloud ──
  SiAmazon, SiAmazonwebservices, SiAwsamplify, SiAwslambda, SiCloudflare,
  SiCloudflareworkers, SiDigitalocean, SiFlydotio, SiGooglecloud, SiHeroku,
  SiHetzner, SiNetlify, SiRailway, SiRender, SiVercel, SiVultr,

  // ── Simple Icons — API & Integration ──
  SiApollographql, SiEnvoyproxy, SiGraphql, SiIstio, SiOpentelemetry,
  SiSwagger, SiTrpc,

  // ── Simple Icons — Version Control ──
  SiBitbucket, SiGit, SiGitbook, SiGitea, SiGithub, SiGithubcopilot,
  SiGitkraken, SiGitlab, SiGitpod, SiMercurial,

  // ── Simple Icons — Build Tools ──
  SiBabel, SiComposer, SiEsbuild, SiGradle, SiApachemaven, SiRollupdotjs,
  SiSwc, SiTurbo, SiTurborepo, SiVite, SiWebpack,

  // ── Simple Icons — Testing ──
  SiCucumber, SiCypress, SiJest, SiPuppeteer, SiSelenium, SiStorybook,
  SiTestinglibrary, SiVitest,

  // ── Simple Icons — CSS & UI Libraries ──
  SiAntdesign, SiBulma, SiBootstrap, SiChakraui, SiFramer, SiMaterialdesign,
  SiMaterialdesignicons, SiMui, SiRadixui, SiSass, SiShadcnui,
  SiStyledcomponents, SiTailwindcss,

  // ── Simple Icons — AI / ML / Data Science ──
  SiAnaconda, SiAnthropic, SiApacheairflow, SiApacheflink, SiApachehadoop,
  SiApachespark, SiDatabricks, SiGeopandas, SiGooglecolab, SiHuggingface,
  SiJupyter, SiKeras, SiLangchain, SiNumpy, SiOllama, SiOpenai, SiOpencv,
  SiPandas, SiPolars, SiPytorch, SiScikitlearn, SiTensorflow,

  // ── Simple Icons — Messaging & Streaming ──
  SiApachekafka, SiApachepulsar, SiNatsdotio, SiRabbitmq,

  // ── Simple Icons — Observability ──
  SiDatadog, SiDynatrace, SiElasticsearch, SiGrafana, SiKibana, SiLogstash,
  SiNewrelic, SiPrometheus, SiSentry, SiSonarcloud, SiSonarqube,

  // ── Simple Icons — Editors & IDEs ──
  SiAndroidstudio, SiDatagrip, SiGoland, SiIntellijidea, SiNeovim,
  SiPhpstorm, SiPycharm, SiRider, SiRstudioide, SiSublimetext, SiVim,
  SiWebstorm, SiXcode,

  // ── Simple Icons — Security & Auth ──
  SiAuth0, SiHashicorp, SiKeycloak, SiLetsencrypt, SiOkta, SiOpenssl,

  // ── Simple Icons — Payments & Communication ──
  SiPaypal, SiResend, SiSendgrid, SiStripe, SiTwilio,

  // ── Simple Icons — Web Servers & CMS ──
  SiApache, SiApachetomcat, SiCaddy, SiContentful, SiCraftcms, SiDirectus,
  SiDrupal, SiMagento, SiMeilisearch, SiNginx, SiPrismic, SiSanity,
  SiShopify, SiStoryblok, SiStrapi, SiWordpress, SiWoocommerce,

  // ── Simple Icons — OS & Platforms ──
  SiAlmalinux, SiAlpinedotjs, SiAlpinelinux, SiAndroid, SiArchlinux,
  SiCentos, SiDebian, SiFedora, SiFreebsd, SiKalilinux, SiLinux, SiNixos,
  SiRaspberrypi, SiRockylinux, SiUbuntu,

  // ── Simple Icons — Blockchain & Web3 ──
  SiCardano, SiEthereum, SiIpfs, SiPolygon, SiRipple, SiSolidity,

  // ── Simple Icons — Game Dev & 3D ──
  SiBlender, SiGodotengine, SiThreedotjs, SiUnity, SiUnrealengine,

  // ── Simple Icons — Design Tools ──
  SiAdobeaftereffects, SiAdobeillustrator, SiAdobephotoshop,
  SiAdobepremierepro, SiAdobexd, SiDavinciresolve, SiFigma, SiInvision,
  SiMiro, SiSketch,

  // ── Simple Icons — Package Managers ──
  SiHomebrew, SiNpm, SiPnpm, SiPoetry, SiYarn,

  // ── Simple Icons — ORM & Query Builders ──
  SiDrizzle, SiHasura, SiHibernate, SiMongoose, SiPrisma, SiReactivex,
  SiSequelize, SiTypeorm,

  // ── Simple Icons — Cross-platform Runtime ──
  SiElectron, SiTauri, SiWebassembly,

  // ── Simple Icons — Realtime & BaaS ──
  SiAppwrite, SiSocketdotio,

  // ── Simple Icons — Search ──
  SiAlgolia,

  // ── Simple Icons — Collaboration & Productivity ──
  SiDevdotto, SiDiscord, SiInsomnia, SiJira, SiLinear, SiNotion, SiPostman,
  SiRetool, SiSlack,

  // ── Simple Icons — Misc Infra / Monitoring ──
  SiChartdotjs, SiObservable, SiRedhat, SiRedhatopenshift,

  // ── VS Code Icons ──
  VscAzure, VscAzureDevops, VscGithub, VscGithubAction,
  VscTerminalDebian, VscTerminalLinux, VscTerminalUbuntu,

  // ── Devicons ──
  DiAndroid, DiAngularSimple, DiApple, DiAws, DiBitbucket, DiBootstrap,
  DiClojure, DiCss3, DiDart, DiDebian, DiDigitalOcean, DiDjango, DiDocker,
  DiDrupal, DiErlang, DiFirebase, DiFsharp, DiGit, DiGithub, DiGo,
  DiGoogleAnalytics, DiGoogleCloudPlatform, DiHaskell, DiHeroku, DiHtml5,
  DiJava, DiJavascript, DiJenkins, DiJira, DiJqueryLogo, DiLinux, DiMagento,
  DiMongodb, DiMysql, DiNginx, DiNodejs, DiPerl, DiPhp, DiPostgresql,
  DiPython, DiReact, DiRedis, DiRuby, DiRust, DiSass, DiScala, DiSwift,
  DiTravis, DiUbuntu, DiUnitySmall, DiWindows, DiWordpress,

  // ── Ant Design Icons ──
  AiFillAndroid, AiFillApple, AiFillGithub, AiFillGitlab, AiFillHtml5,
  AiFillWindows, AiOutlineAndroid, AiOutlineApple, AiOutlineDocker,
  AiOutlineGithub, AiOutlineGitlab, AiOutlineHtml5, AiOutlineJavaScript,
  AiOutlineJava, AiOutlineKubernetes, AiOutlineLinux, AiOutlinePython,
  AiOutlineRuby, AiOutlineWindows,
};

export function getSkillIcon(name: string, color?: string): React.ReactNode {
  const Icon = ICON_MAP[name];
  if (!Icon) return <span className="text-xs opacity-50">{name.slice(0, 2)}</span>;
  return color ? <Icon color={color} /> : <Icon />;
}

export const AVAILABLE_ICONS = Object.keys(ICON_MAP);
