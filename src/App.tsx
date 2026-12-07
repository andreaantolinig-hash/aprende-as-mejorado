import { useId, useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Backpack,
  BedDouble,
  Bell,
  Bike,
  BookOpen,
  Bus,
  Check,
  ChevronDown,
  CircleHelp,
  Coins,
  DoorOpen,
  House,
  KeyRound,
  Lock,
  Map,
  Menu,
  MessageCircle,
  Minus,
  MousePointer2,
  Music2,
  Palette,
  Pause,
  Pencil,
  PersonStanding,
  Play,
  Plus,
  RefreshCcw,
  Save,
  Settings,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Trophy,
  UserRound,
  Users,
  Volume2,
  X,
  Zap,
} from 'lucide-react';

type Screen = 'home' | 'avatar' | 'monster' | 'world' | 'map' | 'morning' | 'school' | 'reunion' | 'boundaries' | 'shop' | 'professional' | 'finish' | 'demo';
type Avatar = { skin: string; hair: string; hairColor: string; eyes: string; eyeColor: string; outfit: string; accessory: string };
type Monster = { body: string; eyes: string; expression: string; accessory: string; intensity: number };
type Place = { name: string; type: string; people: string; transport: string; detail: string; color: string };
type Notification = { id: number; student: string; scene: string; action: string; status: 'Pendiente' | 'Atendida'; time: string };

type IconComponent = typeof House;

const sceneImages = {
  school: '/30d4a55e-e737-45b7-be41-d4e75169cf0f.jpeg',
  map: '/9bd6c85d-3377-4145-99eb-0f79cf5f5b25.jpeg',
  pause: '/4f942016-3f8d-4348-88a2-4a34eaae2e1a.jpeg',
  classroom: '/5938aedc-cf1d-43a2-b4eb-b49cb8760091.jpeg',
};

const initialAvatar: Avatar = { skin: '#D89A72', hair: 'Ondulado', hairColor: '#4E2D23', eyes: 'Redondos', eyeColor: '#315E77', outfit: 'Sudadera amarilla', accessory: 'Ninguno' };
const initialMonster: Monster = { body: '#8D67B0', eyes: 'Tres', expression: 'Amable', accessory: 'Pelo', intensity: 3 };
const initialPlaces: Place[] = [
  { name: 'Mi casa', type: 'Casa', people: 'Madre, padre', transport: 'Andando', detail: 'Jardín con flores', color: '#F8C6A8' },
  { name: 'Cole', type: 'Colegio', people: 'Profesora, amigos', transport: 'En autobús', detail: 'Patio con canastas', color: '#A9D7DC' },
  { name: 'Parque', type: 'Parque', people: 'Amigos', transport: 'En bicicleta', detail: 'Árboles y columpios', color: '#B9D89B' },
  { name: 'Gimnasio', type: 'Centro deportivo', people: 'Entrenador', transport: 'En coche', detail: 'Pista cubierta', color: '#F4D58D' },
  { name: 'Academia', type: 'Actividades extraescolares', people: 'Profesora', transport: 'En transporte público', detail: 'Sala de música', color: '#D8C0E6' },
];
const placeTypes = ['Casa', 'Colegio', 'Parque', 'Casa de familiares', 'Centro deportivo', 'Actividades extraescolares', 'Academia', 'Biblioteca'];
const peopleOptions = ['Madre', 'Padre', 'Abuelos', 'Hermanos', 'Profesora', 'Profesor', 'Entrenador', 'Amigos', 'Psicóloga', 'Cuidador'];
const transports = ['Andando', 'En coche', 'En autobús', 'En transporte público', 'En bicicleta'];
const avatarOptions: Record<string, string[]> = {
  Piel: ['#F2C4A1', '#D89A72', '#A96A4F', '#6D422F'],
  Cabello: ['Liso', 'Ondulado', 'Rizado', 'Corto'],
  'Color de pelo': ['#2F201B', '#4E2D23', '#B96B3C', '#E3B45D'],
  Ojos: ['Redondos', 'Almendrados', 'Grandes'],
  'Color de ojos': ['#315E77', '#4D7E52', '#63482C', '#29313E'],
  Ropa: ['Camiseta coral', 'Camiseta turquesa', 'Sudadera amarilla', 'Vestido azul'],
  Accesorios: ['Ninguno', 'Gafas', 'Gorra', 'Diadema'],
};
const categories = Object.keys(avatarOptions);
const avatarKey: Record<string, keyof Avatar> = { Piel: 'skin', Cabello: 'hair', 'Color de pelo': 'hairColor', Ojos: 'eyes', 'Color de ojos': 'eyeColor', Ropa: 'outfit', Accesorios: 'accessory' };
const studentNames = ['Alma Ríos', 'Bruno Vidal', 'Carla Soler', 'Dani Costa', 'Elena Prats', 'Ferran Gil', 'Gala Moya', 'Hugo León', 'Inés Serra', 'Joel Pardo', 'Kira Vidal', 'Leo Pastor', 'Mara Costa', 'Nora Gil', 'Óscar Rey', 'Pau Roca', 'Queralt Soler', 'Rita Pons', 'Saúl Mena', 'Tina Vidal', 'Unai Costa', 'Vera Gil', 'Wendy Ríos', 'Xavi Pardo', 'Yara Moya'];

function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [avatar, setAvatar] = useState<Avatar>(initialAvatar);
  const [monster, setMonster] = useState<Monster>(initialMonster);
  const [places, setPlaces] = useState<Place[]>(initialPlaces);
  const [coins, setCoins] = useState(35);
  const [inventory, setInventory] = useState<string[]>(['Mochila de explorador']);
  const [completed, setCompleted] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [profileName, setProfileName] = useState('Alex');
  const [sound, setSound] = useState(true);
  const [demoMode, setDemoMode] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('aprende-asi-demo');
    if (saved) {
      try {
        const data = JSON.parse(saved) as Partial<{ avatar: Avatar; monster: Monster; places: Place[]; coins: number; inventory: string[]; completed: string[]; notifications: Notification[]; profileName: string }>;
        if (data.avatar) setAvatar(data.avatar);
        if (data.monster) setMonster(data.monster);
        if (data.places) setPlaces(data.places);
        if (typeof data.coins === 'number') setCoins(data.coins);
        if (data.inventory) setInventory(data.inventory);
        if (data.completed) setCompleted(data.completed);
        if (data.notifications) setNotifications(data.notifications);
        if (data.profileName) setProfileName(data.profileName);
      } catch { localStorage.removeItem('aprende-asi-demo'); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('aprende-asi-demo', JSON.stringify({ avatar, monster, places, coins, inventory, completed, notifications, profileName }));
  }, [avatar, monster, places, coins, inventory, completed, notifications, profileName]);

  useEffect(() => {
    const channel = new BroadcastChannel('aprende-asi-sync');
    channel.onmessage = (event: MessageEvent<{ notifications?: Notification[] }>) => {
      if (event.data.notifications) setNotifications(event.data.notifications);
    };
    return () => channel.close();
  }, []);

  const addNotification = (scene: string): void => {
    const notification: Notification = { id: Date.now(), student: 'ALU-024', scene, action: 'Acercamiento individualizado, escucha activa y orientación educativa.', status: 'Pendiente', time: 'Ahora' };
    const next = [notification, ...notifications];
    setNotifications(next);
    new BroadcastChannel('aprende-asi-sync').postMessage({ notifications: next });
  };

  const reward = (key: string, amount = 10): void => {
    setCoins((current) => current + amount);
    setCompleted((current) => current.includes(key) ? current : [...current, key]);
  };

  const startNew = (): void => { setDemoMode(false); setCompleted([]); setCoins(35); setScreen('avatar'); };
  const continueGame = (): void => setScreen(completed.length > 0 ? 'map' : 'avatar');
  const openDemo = (): void => { setDemoMode(true); setScreen('demo'); };
  const resetDemo = (): void => { localStorage.removeItem('aprende-asi-demo'); setAvatar(initialAvatar); setMonster(initialMonster); setPlaces(initialPlaces); setCoins(35); setInventory(['Mochila de explorador']); setCompleted([]); setNotifications([]); setProfileName('Alex'); setScreen('demo'); };

  const gameProps = { avatar, monster, coins, places, setScreen, reward, addNotification, completed, demoMode };

  return (
    <div className="app-shell">
      <div className="top-ribbon"><span><ShieldCheck size={14} /> Prototipo académico · Datos ficticios</span><span className="ribbon-right"><Music2 size={14} /> {sound ? 'Sonido ambiente activo' : 'Sonido silenciado'} <button className="ribbon-button" onClick={() => setSound(!sound)}>{sound ? 'Silenciar' : 'Activar'}</button></span></div>
      {screen !== 'home' && <Header screen={screen} coins={coins} setScreen={setScreen} demoMode={demoMode} onSettings={() => setSettingsOpen(true)} />}
      <main className={screen === 'home' ? 'main-full' : 'main-content'}>
        {screen === 'home' && <Home onNew={startNew} onContinue={continueGame} onDemo={openDemo} setScreen={setScreen} onSettings={() => setSettingsOpen(true)} />}
        {screen === 'avatar' && <AvatarCreator avatar={avatar} setAvatar={setAvatar} onBack={() => setScreen('home')} onContinue={() => setScreen('monster')} />}
        {screen === 'monster' && <MonsterCreator monster={monster} setMonster={setMonster} onBack={() => setScreen('avatar')} onContinue={() => setScreen('world')} />}
        {screen === 'world' && <WorldBuilder places={places} setPlaces={setPlaces} onBack={() => setScreen('monster')} onContinue={() => setScreen('map')} />}
        {screen === 'map' && <WorldMap avatar={avatar} places={places} onOpen={(place) => setScreen(place === 'Cole' ? 'morning' : 'map')} onContinue={() => setScreen('morning')} />}
        {screen === 'morning' && <Morning {...gameProps} />}
        {screen === 'school' && <SecretScene {...gameProps} />}
        {screen === 'reunion' && <ReunionScene {...gameProps} onBoundaries={() => setScreen('boundaries')} />}
        {screen === 'boundaries' && <BoundariesScene {...gameProps} onFinish={() => setScreen('finish')} />}
        {screen === 'shop' && <Shop coins={coins} inventory={inventory} setCoins={setCoins} setInventory={setInventory} />}
        {screen === 'professional' && <ProfessionalPanel notifications={notifications} setNotifications={setNotifications} />}
        {screen === 'finish' && <Finish avatar={avatar} monster={monster} places={places} coins={coins} completed={completed} profileName={profileName} setProfileName={setProfileName} onMap={() => setScreen('map')} />}
        {screen === 'demo' && <DemoMode {...gameProps} notifications={notifications} setScreen={setScreen} onReset={resetDemo} />}
      </main>
      {screen !== 'home' && <FooterNav setScreen={setScreen} />}
      {settingsOpen && <SettingsModal sound={sound} setSound={setSound} onClose={() => setSettingsOpen(false)} />}
    </div>
  );
}

function Header({ screen, coins, setScreen, demoMode, onSettings }: { screen: Screen; coins: number; setScreen: (screen: Screen) => void; demoMode: boolean; onSettings: () => void }) {
  const titles: Partial<Record<Screen, string>> = { avatar: 'Crea tu avatar', monster: 'Mi monstruo', world: 'Construye tu mundo', map: 'Mi mundo', morning: 'Una mañana tranquila', school: 'Los secretos', reunion: 'Una reunión familiar', boundaries: 'Mis límites importan', shop: 'Tienda de recompensas', professional: 'Panel profesional', finish: 'Tu carnet de explorador', demo: 'Demo para exposición' };
  return <header className="game-header"><button className="brand-lockup" onClick={() => setScreen(demoMode ? 'demo' : 'home')}><span className="brand-mark"><Sparkles size={19} /></span><span>Aprende <b>ASI</b></span></button><div className="header-title">{titles[screen]}</div><div className="header-actions"><div className="coin-pill"><Coins size={17} /> {coins}</div><button className="icon-button" onClick={() => setScreen('shop')} title="Tienda"><ShoppingBag size={19} /></button><button className="icon-button" onClick={() => setScreen('professional')} title="Panel profesional"><Bell size={19} /></button><button className="icon-button" onClick={onSettings} title="Configuración"><Settings size={19} /></button></div></header>;
}

function Home({ onNew, onContinue, onDemo, setScreen, onSettings }: { onNew: () => void; onContinue: () => void; onDemo: () => void; setScreen: (screen: Screen) => void; onSettings: () => void }) {
  return <section className="home-screen"><div className="home-art"><div className="sun-disc" /><div className="cloud cloud-a" /><div className="cloud cloud-b" /><div className="hill hill-a" /><div className="hill hill-b" /><div className="home-tree tree-one" /><div className="home-tree tree-two" /><div className="home-house"><div className="house-roof" /><div className="house-body"><div className="window" /><div className="door" /></div></div><div className="home-path" /><div className="character home-character"><div className="char-hair" /><div className="char-face" /><div className="char-body" /><div className="char-leg leg-one" /><div className="char-leg leg-two" /></div><div className="home-monster"><div className="monster-eyes"><i /><i /><i /></div><div className="monster-mouth" /></div><div className="home-sign">un mundo para aprender<br /><b>y sentirte seguro</b></div></div><div className="home-menu"><div className="home-logo"><div className="logo-spark"><Sparkles size={25} /></div><div><div className="logo-name">Aprende <strong>ASI</strong></div><div className="logo-tag">aventuras para cuidarnos</div></div></div><p className="home-intro">Explora, decide y descubre que tu voz importa.</p><div className="main-menu-buttons"><button className="primary-button large" onClick={onNew}><Play size={20} fill="currentColor" /> Nueva partida</button><button className="secondary-button large" onClick={onContinue}><RefreshCcw size={19} /> Continuar partida</button><button className="ghost-menu" onClick={() => setScreen('avatar')}><UserRound size={18} /> Mi avatar</button><button className="ghost-menu" onClick={() => setScreen('monster')}><Sparkles size={18} /> Mi monstruo</button><button className="ghost-menu" onClick={() => setScreen('map')}><Map size={18} /> Mi mundo</button><button className="ghost-menu" onClick={() => setScreen('professional')}><ShieldCheck size={18} /> Panel profesional</button></div><div className="home-bottom"><button className="text-button" onClick={() => setScreen('shop')}><ShoppingBag size={16} /> Tienda</button><button className="text-button" onClick={onSettings}><Settings size={16} /> Configuración</button><button className="demo-button" onClick={onDemo}><Zap size={16} /> Demo para exposición</button></div><div className="home-note"><Lock size={13} /> Solo usamos información ficticia para esta demostración.</div></div></section>;
}

function AvatarPreview({ avatar, compact = false }: { avatar: Avatar; compact?: boolean }) {
  const shirt = avatar.outfit.includes('turquesa') ? '#5EB3B5' : avatar.outfit.includes('amarilla') ? '#F2C75C' : avatar.outfit.includes('azul') ? '#6F9ED0' : '#E98D79';
  const dress = avatar.outfit.includes('Vestido');
  const long = avatar.hair === 'Liso' || avatar.hair === 'Ondulado';
  const uid = useId().replace(/:/g, "");
  const tint = (hex: string, amount: number) => { const n = parseInt(hex.slice(1),16); return `rgb(${[n>>16,(n>>8)&255,n&255].map(v=>Math.round(amount>0?v+(255-v)*amount:v*(1+amount))).join(",")})`; };
  const paint = (name: string) => `url(#${uid}-${name})`;
  return <div className={`avatar-preview character-art ${compact ? 'compact' : ''}`}><svg viewBox="0 0 200 300" role="img" aria-label="Avatar personalizado" xmlns="http://www.w3.org/2000/svg">
    <defs>{[["skin",avatar.skin],["hair",avatar.hairColor],["shirt",shirt],["pants","#526b89"]].map(([name,color])=><radialGradient key={name} id={`${uid}-${name}`} cx="30%" cy="22%" r="85%"><stop stopColor={tint(color,.26)}/><stop offset=".55" stopColor={color}/><stop offset="1" stopColor={tint(color,-.24)}/></radialGradient>)}<radialGradient id={`${uid}-light`} cx="30%" cy="20%" r="80%"><stop stopColor="white" stopOpacity=".38"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient><linearGradient id={`${uid}-shade`} x2=".8" y2="1"><stop stopColor="#30213c" stopOpacity="0"/><stop offset="1" stopColor="#30213c" stopOpacity=".24"/></linearGradient></defs><ellipse cx="100" cy="285" rx="61" ry="9" fill="#344b58" opacity=".13"/>
    <g stroke="#493b42" strokeOpacity=".18" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round">
    {long && <path d="M38 85 Q22 146 37 190 Q62 201 78 173 L127 173 Q155 199 170 178 Q177 139 162 82Z" fill={paint("hair")}/>}
    <path d="M66 207 L65 267 Q77 276 91 267 L99 221 L109 267 Q123 276 136 267 L134 207Z" fill={dress ? avatar.skin : '#526b89'}/>
    <path d="M65 263 Q52 265 50 277 Q50 284 91 282 L93 266 M109 266 L109 282 Q150 284 150 277 Q148 265 136 263" fill="#f7eee2"/>
    <path d="M53 164 Q39 174 34 210 Q31 222 42 225 Q52 226 55 214 L69 180 M147 164 Q161 174 166 210 Q169 222 158 225 Q148 226 145 214 L131 180" fill={paint("skin")}/>
    <path d="M85 143 L85 160 Q100 175 115 160 L115 143" fill={paint("skin")}/>
    <path d={dress ? 'M83 158 Q61 157 49 177 L65 190 L70 185 L52 235 Q100 250 148 235 L130 185 L135 190 L151 177 Q139 157 117 158 Q100 177 83 158Z' : 'M83 158 Q61 157 49 177 L65 190 L69 183 L67 222 Q100 231 133 222 L131 183 L135 190 L151 177 Q139 157 117 158 Q100 177 83 158Z'} fill={paint("shirt")}/>
    {avatar.outfit.includes('Sudadera') ? <><path d="M80 199 Q100 206 120 199 L116 214 L84 214Z" fill="#fff" opacity=".24"/><path d="M90 173 L90 187 M110 173 L110 187" stroke="#fff3d4"/></> : <path d="M100 185 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1Z" fill="#fff4dc" stroke="none"/>}
    <ellipse cx="40" cy="105" rx="12" ry="16" fill={paint("skin")}/><ellipse cx="160" cy="105" rx="12" ry="16" fill={paint("skin")}/>
    <path d="M42 79 Q42 28 100 28 Q158 28 158 79 L158 111 Q155 151 100 157 Q45 151 42 111Z" fill={paint("skin")}/>
    <path d="M42 79 Q42 28 100 28 Q158 28 158 79 L158 111 Q155 151 100 157 Q45 151 42 111Z" fill={paint("light")} stroke="none" opacity=".55"/>
    {avatar.hair === 'Rizado' ? <g fill={paint("hair")}>{[[45,65],[48,44],[67,31],[90,24],[113,25],[137,34],[154,51],[157,72],[78,48],[109,45],[132,54]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="19"/>)}</g> : <path fill={paint("hair")} d={avatar.hair === 'Corto' ? 'M40 89 Q24 40 65 25 Q113 4 151 35 Q172 55 158 86 L147 61 Q119 73 91 48 Q74 77 48 73Z' : avatar.hair === 'Liso' ? 'M40 102 Q19 35 65 21 Q116 4 153 38 Q174 63 160 102 L149 61 Q100 67 83 44 Q67 73 49 80Z' : 'M40 103 Q20 66 39 40 Q52 16 84 23 Q113 5 140 27 Q177 39 160 103 L149 71 Q133 84 117 63 Q96 84 79 58 Q65 83 49 78Z'}/>}
    <path d="M57 47 Q77 29 101 33" stroke="#fff" opacity=".22" strokeWidth="5" fill="none"/>
    {[75,125].map(x=><g key={x}><path d={`M${x-10} 91 Q${x} 85 ${x+10} 91`} fill="none" stroke={avatar.hairColor}/><ellipse cx={x} cy="108" rx={avatar.eyes === 'Almendrados' ? 14 : 13} ry={avatar.eyes === 'Grandes' ? 17 : avatar.eyes === 'Almendrados' ? 10 : 14} fill="#fffaf3"/><ellipse cx={x+1} cy="109" rx="9" ry="11" fill={avatar.eyeColor} stroke="none"/><circle cx={x+1} cy="110" r="5.5" fill="#302b39" stroke="none"/><circle cx={x-1} cy="105" r="3.5" fill="white" stroke="none"/><ellipse cx={x+(x<100?-13:13)} cy="125" rx="9" ry="4" fill="#e98183" opacity=".48" stroke="none"/></g>)}
    <path d="M98 119 Q94 125 102 125 M90 135 Q100 144 111 135" fill="none" stroke="#593c42" strokeOpacity=".8" strokeWidth="2.4"/>
    {avatar.accessory === 'Gafas' && <g fill="none" stroke="#344e65" strokeWidth="4"><rect x="58" y="96" width="34" height="25" rx="10"/><rect x="108" y="96" width="34" height="25" rx="10"/><path d="M92 106 Q100 100 108 106"/></g>}
    {avatar.accessory === 'Gorra' && <g fill="#76b8b2"><path d="M39 52 Q38 9 99 9 Q153 9 160 55Z"/><path d="M40 52 Q100 43 171 55 Q187 66 156 68 L48 61Z"/></g>}
    {avatar.accessory === 'Diadema' && <g fill="#eaa0b8"><path d="M42 65 Q99 -4 158 65" fill="none" stroke="#eaa0b8" strokeWidth="8"/><path d="M123 30 Q98 5 99 31 Q100 45 123 34 Q150 47 151 22 Q148 7 123 30Z"/></g>}
    </g></svg></div>;
}

function AvatarCreator({ avatar, setAvatar, onBack, onContinue }: { avatar: Avatar; setAvatar: (avatar: Avatar) => void; onBack: () => void; onContinue: () => void }) {
  const [category, setCategory] = useState('Piel');
  const [saved, setSaved] = useState(false);
  const choose = (value: string): void => setAvatar({ ...avatar, [avatarKey[category]]: value });
  const randomize = (): void => setAvatar({ skin: avatarOptions.Piel[Math.floor(Math.random() * 4)], hair: avatarOptions.Cabello[Math.floor(Math.random() * 4)], hairColor: avatarOptions['Color de pelo'][Math.floor(Math.random() * 4)], eyes: avatarOptions.Ojos[Math.floor(Math.random() * 3)], eyeColor: avatarOptions['Color de ojos'][Math.floor(Math.random() * 4)], outfit: avatarOptions.Ropa[Math.floor(Math.random() * 4)], accessory: avatarOptions.Accesorios[Math.floor(Math.random() * 4)] });
  return <section className="creator-layout"><div className="creator-copy"><div className="eyebrow"><Palette size={15} /> Paso 1 de 3</div><h1>Crea un avatar<br /><em>lo más parecido a ti</em></h1><p className="lead">Este personaje te acompañará por todo tu mundo. Puedes cambiarlo cuando quieras.</p><div className="creator-tips"><div><ShieldCheck size={18} /><span>Tu personaje es único</span></div><div><MousePointer2 size={18} /><span>Prueba diferentes estilos</span></div></div><div className="creator-actions"><button className="secondary-button" onClick={randomize}><Sparkles size={18} /> Avatar aleatorio</button><button className={`primary-button ${saved ? 'saved' : ''}`} onClick={() => setSaved(true)}>{saved ? <Check size={18} /> : <Save size={18} />} {saved ? 'Avatar guardado' : 'Guardar avatar'}</button></div><button className="back-link" onClick={onBack}><ArrowLeft size={16} /> Volver</button></div><div className="creator-stage"><div className="stage-grid" /><div className="stage-bubble">¡Hola! Este soy yo.</div><AvatarPreview avatar={avatar} /><div className="stage-name"><span className="online-dot" /> {saved ? 'Avatar guardado' : 'Tu avatar'}</div></div><div className="creator-panel"><div className="panel-heading"><span>Personaliza</span><span className="step-count">{category}</span></div><div className="category-tabs">{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="option-grid">{avatarOptions[category].map((option) => <button key={option} className={`option-card ${avatar[avatarKey[category]] === option ? 'selected' : ''}`} onClick={() => choose(option)}><span className="option-visual" style={category === 'Piel' ? { backgroundColor: option } : category.includes('Color') ? { backgroundColor: option } : undefined}>{category === 'Cabello' ? <span className={`hair-swatch ${option.toLowerCase()}`} /> : category === 'Ojos' ? <span className="eye-swatch" /> : category === 'Ropa' ? <span className="shirt-swatch" /> : category === 'Accesorios' ? <span className="accessory-swatch">{option === 'Gafas' ? '◌' : option === 'Gorra' ? '⌒' : option === 'Diadema' ? '∩' : '—'}</span> : null}</span><span>{option}</span>{avatar[avatarKey[category]] === option && <Check size={14} />}</button>)}</div><div className="panel-footer"><span><KeyRound size={14} /> Se guarda automáticamente</span><button className="primary-button" onClick={onContinue}>Continuar <ArrowRight size={17} /></button></div></div></section>;
}

function MonsterPreview({ monster, compact = false }: { monster: Monster; compact?: boolean }) {
  const uid = useId().replace(/:/g, '');
  const count = monster.eyes === 'Tres' ? 3 : monster.eyes === 'Uno' ? 1 : 2;
  const eyes = count === 1 ? [100] : count === 2 ? [72,128] : [58,100,142];
  const shape = monster.body === '#F4C078' ? 'M43 69 Q100 17 157 69 Q190 116 165 190 Q100 222 35 190 Q10 116 43 69Z' : monster.body === '#86CBA1' ? 'M34 97 Q32 35 100 35 Q168 35 166 97 Q191 190 151 202 L49 202 Q9 190 34 97Z' : 'M35 83 Q53 35 100 39 Q147 35 165 83 Q190 124 166 186 Q150 209 100 209 Q50 209 34 186 Q10 124 35 83Z';
  return <div className={`monster-preview character-art ${compact ? 'compact' : ''}`}><svg viewBox="0 0 200 240" role="img" aria-label="Monstruo personalizado" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id={`${uid}-body`} cx="30%" cy="22%" r="85%"><stop stopColor={monster.body}/><stop offset=".7" stopColor={monster.body}/><stop offset="1" stopColor={monster.body}/></radialGradient><radialGradient id={`${uid}-shine`} cx="25%" cy="20%" r="85%"><stop stopColor="white" stopOpacity=".48"/><stop offset=".6" stopColor="white" stopOpacity="0"/><stop offset="1" stopColor="#30213c" stopOpacity=".25"/></radialGradient></defs><ellipse cx="100" cy="226" rx="70" ry="9" fill="#344b58" opacity=".15"/><g stroke="#483b59" strokeOpacity=".22" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
  <path d="M39 112 Q5 105 8 144 Q10 163 39 155 M161 112 Q195 105 192 144 Q190 163 161 155" fill={monster.body}/>
  <path d="M48 187 Q27 200 31 217 Q49 229 81 214 L86 194 M114 194 L119 214 Q151 229 169 217 Q173 200 152 187" fill={monster.body}/>
  {(monster.accessory === 'Cuernos' || monster.intensity >= 4) && <g fill="#f7d29a"><path d={`M48 70 Q23 46 34 ${monster.intensity > 3 ? 9 : 25} Q47 42 72 49Z`}/><path d={`M152 70 Q177 46 166 ${monster.intensity > 3 ? 9 : 25} Q153 42 128 49Z`}/></g>}
  {monster.accessory === 'Orejas' && <g fill={monster.body}><path d="M40 90 Q2 76 9 39 Q39 40 57 70Z"/><path d="M160 90 Q198 76 191 39 Q161 40 143 70Z"/></g>}
  <path d={shape} fill={monster.body}/><path d={shape} fill={`url(#${uid}-shine)`} stroke="none"/><ellipse cx="100" cy="167" rx="45" ry="34" fill="#fff" opacity=".19" stroke="none"/><path d="M43 86 Q52 62 76 55" stroke="white" opacity=".28" strokeWidth="7" fill="none"/>
  {monster.accessory === 'Pelo' && <path d="M63 51 Q54 28 73 17 Q76 34 91 38 Q86 15 105 10 Q105 30 119 38 Q132 20 145 27 L139 55" fill={monster.body}/>}
  {monster.accessory === 'Sombrero' && <g fill="#f5c46f"><path d="M67 47 L73 12 L128 12 L134 47Z"/><ellipse cx="100" cy="48" rx="52" ry="9"/></g>}
  {eyes.map(x=><g key={x}><ellipse cx={x} cy="105" rx={count===1?29:19} ry={monster.expression==='Sorprendido'?28:23} fill="#fff9e9"/><ellipse cx={x+2} cy="108" rx="9" ry="13" fill="#483b59" stroke="none"/><circle cx={x-1} cy="102" r="4" fill="white" stroke="none"/>{(monster.expression==='Serio'||monster.intensity>=4)&&<path d={`M${x-15} 79 L${x+13} 86`} strokeWidth="4"/>}</g>)}
  {monster.expression === 'Sorprendido' ? <ellipse cx="100" cy="151" rx="13" ry="17" fill="#483b59"/> : monster.expression === 'Serio' ? <path d="M83 153 Q100 146 117 153" fill="none"/> : <path d="M77 144 Q100 158 123 144 Q118 173 100 173 Q82 173 77 144Z" fill="#483b59"/>}
  {monster.intensity >= 3 && monster.expression === 'Amable' && <path d="M83 148 L93 151 L88 160Z M107 151 L117 148 L112 160Z" fill="#fff9e9" stroke="none"/>}
  {monster.accessory === 'Manchas' && <g fill="#483b59" opacity=".25" stroke="none"><circle cx="44" cy="143" r="9"/><circle cx="53" cy="164" r="5"/><circle cx="153" cy="146" r="11"/><circle cx="143" cy="174" r="6"/></g>}
  </g></svg></div>;
}

function MonsterCreator({ monster, setMonster, onBack, onContinue }: { monster: Monster; setMonster: (monster: Monster) => void; onBack: () => void; onContinue: () => void }) {
  const silhouettes = ['#F4C078', '#86CBA1', '#78A8D8', '#D88DB0', '#C4A0D8', '#F09A72'];
  return <section className="creator-layout monster-layout"><div className="creator-copy"><div className="eyebrow"><Sparkles size={15} /> Paso 2 de 3</div><h1>Elige qué muñeco<br /><em>quieres personalizar</em></h1><p className="lead">Para que te dé un poco de susto. Será una representación simbólica: no tiene género, nombre ni aspecto de una persona real.</p><div className="education-card"><ShieldCheck size={20} /><span>Las situaciones incómodas también pueden involucrar a personas conocidas o de apariencia amable.</span></div><button className="back-link" onClick={onBack}><ArrowLeft size={16} /> Volver al avatar</button></div><div className="monster-stage"><div className="stage-grid" /><div className="monster-speech">Puedo cambiar<br />cuando tú quieras.</div><MonsterPreview monster={monster} /></div><div className="creator-panel monster-panel"><div className="panel-heading"><span>Elige un muñeco</span><span className="step-count">{monster.intensity === 1 ? 'Suave' : monster.intensity < 4 ? 'Curioso' : 'Inquietante'}</span></div><div className="monster-picks">{silhouettes.map((color, index) => <button key={color} className={`monster-pick ${monster.body === color ? 'selected' : ''}`} onClick={() => setMonster({ ...monster, body: color })}><span className="monster-thumbnail"><MonsterPreview monster={{ ...monster, body: color }} compact /></span><small>Muñeco {index + 1}</small></button>)}</div><label className="select-label">Personalización <ChevronDown size={15} /><select value={monster.accessory} onChange={(event) => setMonster({ ...monster, accessory: event.target.value })}><option>Ninguno</option><option>Cuernos</option><option>Orejas</option><option>Manchas</option><option>Pelo</option><option>Sombrero</option></select></label><div className="monster-controls"><label>Ojos<select value={monster.eyes} onChange={(event) => setMonster({ ...monster, eyes: event.target.value })}><option>Uno</option><option>Dos</option><option>Tres</option></select></label><label>Expresión<select value={monster.expression} onChange={(event) => setMonster({ ...monster, expression: event.target.value })}><option>Amable</option><option>Serio</option><option>Sorprendido</option></select></label></div><div className="intensity-control"><div><span>Intensidad visual</span><b>{monster.intensity}/5</b></div><input type="range" min="1" max="5" value={monster.intensity} onChange={(event) => setMonster({ ...monster, intensity: Number(event.target.value) })} /></div><button className="primary-button full" onClick={onContinue}>Guardar monstruo y continuar <ArrowRight size={17} /></button></div></section>;
}

function WorldBuilder({ places, setPlaces, onBack, onContinue }: { places: Place[]; setPlaces: (places: Place[]) => void; onBack: () => void; onContinue: () => void }) {
  const updatePlace = (index: number, key: keyof Place, value: string): void => setPlaces(places.map((place, placeIndex) => placeIndex === index ? { ...place, [key]: value } : place));
  return <section className="world-builder"><div className="section-intro"><div className="eyebrow"><Map size={15} /> Paso 3 de 3</div><h1>Construye tu mundo</h1><p>Escribe cinco lugares a los que sueles ir, las personas importantes que hay en esos lugares y cómo llegas hasta ellos.</p><div className="fiction-pill"><Lock size={14} /> Usa nombres ficticios, nunca direcciones reales</div></div><div className="place-form-grid">{places.map((place, index) => <div className="place-card" key={`${index}-${place.name}`}><div className="place-card-top"><span className="place-number">0{index + 1}</span><div><strong>{place.name}</strong><small>Localización personalizable</small></div><span className="place-color" style={{ backgroundColor: place.color }} /></div><label>Nombre ficticio<input value={place.name} onChange={(event) => updatePlace(index, 'name', event.target.value)} /></label><label>Tipo<select value={place.type} onChange={(event) => updatePlace(index, 'type', event.target.value)}>{placeTypes.map((type) => <option key={type}>{type}</option>)}</select></label><label>Personas importantes<select value={place.people} onChange={(event) => updatePlace(index, 'people', event.target.value)}>{peopleOptions.map((person) => <option key={person}>{person}</option>)}</select></label><label>Cómo llegas<select value={place.transport} onChange={(event) => updatePlace(index, 'transport', event.target.value)}>{transports.map((transport) => <option key={transport}>{transport}</option>)}</select></label><label>Características<input value={place.detail} onChange={(event) => updatePlace(index, 'detail', event.target.value)} /></label><div className="color-picker-row"><span>Color del lugar</span>{['#F8C6A8', '#A9D7DC', '#B9D89B', '#F4D58D', '#D8C0E6'].map((color) => <button key={color} className={place.color === color ? 'active' : ''} style={{ backgroundColor: color }} onClick={() => updatePlace(index, 'color', color)} />)}</div></div>)}</div><div className="builder-footer"><button className="back-link" onClick={onBack}><ArrowLeft size={16} /> Volver</button><div className="world-progress"><span>5 de 5 lugares listos</span><div><i /></div></div><button className="primary-button" onClick={onContinue}>Generar mi mapa <Map size={17} /></button></div></section>;
}

function WorldMap({ avatar, places, onOpen, onContinue }: { avatar: Avatar; places: Place[]; onOpen: (place: string) => void; onContinue: () => void }) {
  const positions = [{ left: '17%', top: '23%' }, { left: '52%', top: '18%' }, { left: '28%', top: '65%' }, { left: '71%', top: '47%' }, { left: '53%', top: '74%' }];
  return <section className="map-screen"><div className="map-intro"><div><div className="eyebrow"><Map size={15} /> Tu mundo ya está listo</div><h1>Un mundo hecho <em>para ti</em></h1><p>Haz clic en un lugar para explorarlo. Los caminos conectan cada parte de tu rutina.</p></div><div className="map-legend"><span><i className="legend-dot blue" /> Tu avatar</span><span><i className="legend-dot green" /> Lugar creado</span><span><i className="legend-dot yellow" /> Ruta de hoy</span></div></div><div className="illustrated-map"><img src={sceneImages.map} alt="Mapa ilustrado del mundo virtual" /><svg className="map-roads" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M9 55 C23 50, 27 28, 49 27 S75 32, 91 52 M30 78 C39 62, 49 62, 60 68 S78 77, 92 85" /><path d="M44 8 C43 22, 45 30, 56 42 S63 65, 52 93" /></svg>{places.map((place, index) => <button key={place.name} className="map-hotspot" style={positions[index]} onClick={() => onOpen(place.name)}><span className="hotspot-icon" style={{ backgroundColor: place.color }}><House size={18} /></span><strong>{place.name}</strong><small>{place.type}</small></button>)}<div className="map-player" style={{ left: '43%', top: '50%' }}><AvatarPreview avatar={avatar} compact /><span>tú</span></div><div className="map-vehicle"><Bus size={20} /></div></div><div className="map-bottom"><div className="map-help"><MousePointer2 size={18} /><span><b>Explora tu mapa</b><br />Pulsa un edificio para entrar</span></div><button className="primary-button" onClick={onContinue}>Empezar mi rutina <ArrowRight size={17} /></button></div></section>;
}

function SceneFrame({ title, kicker, image, children, className = '' }: { title: string; kicker: string; image: string; children: ReactNode; className?: string }) {
  return <section className={`scene-screen ${className}`}><div className="scene-backdrop" style={{ backgroundImage: `linear-gradient(90deg, rgba(249,247,255,.94) 0%, rgba(249,247,255,.62) 48%, rgba(249,247,255,.3) 100%), url(${image})` }}><div className="scene-copy"><div className="eyebrow light"><span className="live-dot" /> {kicker}</div><h1>{title}</h1>{children}</div></div></section>;
}

function Morning({ avatar, places, setScreen, reward, completed }: { avatar: Avatar; places: Place[]; monster: Monster; coins: number; setScreen: (screen: Screen) => void; reward: (key: string, amount?: number) => void; addNotification: (scene: string) => void; completed: string[]; demoMode: boolean }) {
  const [step, setStep] = useState(0);
  const [bed, setBed] = useState([false, false, false]);
  const transport = places[1]?.transport || 'En autobús';
  const tasks = [{ title: 'Despiértate', icon: BedDouble, text: 'Pulsa el despertador y después ayuda a tu avatar a levantarse.' }, { title: 'Haz la cama', icon: House, text: 'Toca las almohadas, las sábanas y la manta para ordenar la cama.' }, { title: 'Prepárate', icon: Shirt, text: 'Elige una ropa cómoda en el armario.' }, { title: 'Desayuna', icon: Sun, text: 'Coloca una fruta en la mesa y comparte un desayuno tranquilo.' }];
  const finishTask = (): void => { if (step < 3) { reward(`morning-${step}`, 5); setStep(step + 1); } else { reward('morning-complete', 10); setScreen('school'); } };
  return <SceneFrame title="Una mañana tranquila" kicker="CASA · 08:00" image={sceneImages.classroom} className="morning-scene"><div className="morning-room"><div className="room-bed"><span className={bed.every(Boolean) ? 'tidy' : ''} /><span /><span /></div><div className="room-window" /><div className="room-rug" /><div className="room-avatar"><AvatarPreview avatar={avatar} compact /></div><div className="room-object alarm" onClick={() => setBed([true, ...bed.slice(1)])}><span>08:00</span><Bell size={16} /></div><div className="room-object wardrobe"><Shirt size={20} /></div></div><div className="task-card"><div className="task-number">0{step + 1}</div><div className="task-icon">{(() => { const Icon = tasks[step].icon as IconComponent; return <Icon size={20} />; })()}</div><div className="task-copy"><small>ACTIVIDAD DE LA MAÑANA</small><h2>{tasks[step].title}</h2><p>{tasks[step].text}</p></div>{step === 1 && <div className="bed-interactions">{['Almohada', 'Sábana', 'Manta'].map((item, index) => <button key={item} className={bed[index] ? 'done' : ''} onClick={() => setBed(bed.map((value, itemIndex) => itemIndex === index ? true : value))}>{bed[index] ? <Check size={13} /> : <Plus size={13} />} {item}</button>)}</div>}<button className="primary-button" onClick={finishTask}>{step === 3 ? 'Ir al colegio' : 'Completar actividad'} <ArrowRight size={16} /></button></div><div className="transport-toast"><Bus size={17} /><span>Hoy vas al cole: <b>{transport}</b></span></div></SceneFrame>;
}

function SecretScene({ avatar, monster, setScreen, reward, addNotification, completed }: { avatar: Avatar; monster: Monster; coins: number; setScreen: (screen: Screen) => void; reward: (key: string, amount?: number) => void; addNotification: (scene: string) => void; completed: string[]; demoMode: boolean }) {
  const [phase, setPhase] = useState(0);
  const [showHelp, setShowHelp] = useState(false);
  const choose = (option: 'a' | 'b'): void => { if (phase === 0 && option === 'b') setPhase(1); else if (phase === 1 && option === 'b') { reward('secret', 20); setPhase(2); } else { addNotification('Los secretos'); setShowHelp(true); } };
  if (showHelp) return <SceneFrame title="Acompañamiento" kicker="AULA · PAUSA EDUCATIVA" image={sceneImages.pause} className="decision-scene"><div className="help-modal"><div className="help-modal-icon"><ShieldCheck size={28} /></div><h2>Este nivel no está completado, vamos a pedir que nos ayude la psicóloga a completarlo</h2><p>Necesitar ayuda está bien. La psicóloga puede acompañarte sin juzgarte ni culparte.</p><button className="primary-button" onClick={() => { setShowHelp(false); setPhase(2); reward('secret-help', 20); }}>Continuar con acompañamiento <ArrowRight size={16} /></button></div></SceneFrame>;
  if (phase === 2) return <SceneFrame title="Tu voz es importante" kicker="AULA · ACTIVIDAD COMPLETADA" image={sceneImages.classroom} className="decision-scene"><div className="positive-modal"><div className="success-seal"><Check size={29} /></div><h2>Puedes contarle a una persona de confianza cualquier situación que te haga sentir incómodo, preocupado o asustado</h2><div className="coin-reward"><Coins size={21} /> +20 monedas</div><button className="primary-button" onClick={() => setScreen('reunion')}>Continuar la jornada <ArrowRight size={16} /></button></div></SceneFrame>;
  return <SceneFrame title="Los secretos" kicker="COLEGIO · DESPUÉS DE CLASE" image={sceneImages.classroom} className="decision-scene"><div className="classroom-characters"><div className="scene-avatar"><AvatarPreview avatar={avatar} compact /></div><div className="scene-monster"><MonsterPreview monster={monster} compact /></div></div><div className="dialogue-bubble"><MessageCircle size={16} /><span>{phase === 0 ? 'Lo que te estaba contando es un secreto, no se lo puedes decir a nadie.' : 'Es un secreto entre los dos. Tú eres especial por ello.'}</span></div><div className="choice-row"><button onClick={() => choose('a')}><span>a)</span>{phase === 0 ? 'Vale, no se lo voy a decir a nadie' : 'Vale, no se lo voy a decir a nadie'}</button><button onClick={() => choose('b')}><span>b)</span>{phase === 0 ? '¿Por qué no se lo puedo contar a nadie?' : 'Se lo voy a contar a un adulto, porque no me gusta cómo me estás haciendo sentir'}</button></div><div className="scene-progress"><span className="active" /><span className={phase > 0 ? 'active' : ''} /><span /></div></SceneFrame>;
}

function ReunionScene({ avatar, monster, setScreen, reward, completed, onBoundaries }: { avatar: Avatar; monster: Monster; coins: number; setScreen: (screen: Screen) => void; reward: (key: string, amount?: number) => void; addNotification: (scene: string) => void; completed: string[]; demoMode: boolean; onBoundaries: () => void }) {
  const [moment, setMoment] = useState(0);
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null);
  const moments = ['En la entrada', 'En el pasillo', 'Durante la comida', 'En el sofá'];
  const answer = (value: 'yes' | 'no'): void => { setChoice(value); if (moment < 3) { reward(`greeting-${moment}`, 4); } };
  const next = (): void => { if (moment < 3) { setMoment(moment + 1); setChoice(null); } else { reward('reunion', 15); onBoundaries(); } };
  return <SceneFrame title="Una reunión familiar" kicker={`CASA · ${moments[moment]}`} image={sceneImages.school} className="reunion-scene"><div className="reunion-home-art"><div className="sofa" /><div className="dining-table" /><div className="party-plant" /><div className="party-avatar"><AvatarPreview avatar={avatar} compact /></div><div className="party-monster"><MonsterPreview monster={monster} compact /></div></div><div className="dialogue-bubble reunion-bubble"><MessageCircle size={16} /><span>¿Me siento cómodo con que me abrace o me dé un beso?</span></div><div className="choice-row two"><button className={choice === 'yes' ? 'chosen' : ''} onClick={() => answer('yes')}><span>a)</span> Sí</button><button className={choice === 'no' ? 'chosen' : ''} onClick={() => answer('no')}><span>b)</span> No</button></div>{choice && <div className="choice-feedback">{choice === 'yes' ? 'Puedes aceptar un saludo cuando realmente quieres hacerlo.' : 'Decir que no también está bien. Tu decisión se respeta.'}</div>}<div className="reunion-footer"><div className="moment-dots">{moments.map((item, index) => <span key={item} className={index <= moment ? 'active' : ''} title={item} />)}</div>{choice && <button className="primary-button" onClick={next}>{moment === 3 ? 'Continuar' : 'Siguiente momento'} <ArrowRight size={16} /></button>}</div></SceneFrame>;
}

function BoundariesScene({ avatar, monster, setScreen, reward, addNotification, onFinish }: { avatar: Avatar; monster: Monster; coins: number; setScreen: (screen: Screen) => void; reward: (key: string, amount?: number) => void; addNotification: (scene: string) => void; completed: string[]; demoMode: boolean; onFinish: () => void }) {
  const [help, setHelp] = useState(false);
  const [choice, setChoice] = useState<'speak' | 'quiet' | null>(null);
  const select = (value: 'speak' | 'quiet'): void => { setChoice(value); if (value === 'quiet') { addNotification('Respeto de los límites'); setHelp(true); } else reward('boundaries', 20); };
  return <SceneFrame title="Mis límites importan" kicker="CASA · UNA DECISIÓN IMPORTANTE" image={sceneImages.pause} className="decision-scene"><div className="boundary-scene"><div className="boundary-avatar"><AvatarPreview avatar={avatar} compact /></div><div className="boundary-monster"><MonsterPreview monster={monster} compact /></div><div className="pause-ring"><Pause size={21} /></div></div>{help ? <div className="help-modal compact-help"><div className="help-modal-icon"><ShieldCheck size={28} /></div><h2>Este nivel no está completado, vamos a pedir que nos ayude la psicóloga a completarlo</h2><p>A veces podemos sentir miedo, quedarnos callados o no saber qué hacer. Eso no significa que estemos dando permiso. No es culpa nuestra y siempre podemos pedir ayuda.</p><button className="primary-button" onClick={() => { setHelp(false); setChoice('speak'); reward('boundaries-help', 20); }}>Elegir una persona de confianza <ArrowRight size={16} /></button></div> : choice === 'speak' ? <div className="positive-modal compact-help"><div className="success-seal"><Check size={29} /></div><h2>Puedes expresar tus límites. Las demás personas deben respetarlos.</h2><div className="coin-reward"><Coins size={21} /> +20 monedas</div><button className="primary-button" onClick={onFinish}>Terminar actividad <ArrowRight size={16} /></button></div> : <><div className="dialogue-bubble boundary-bubble"><MessageCircle size={16} /><span>La aproximación se detiene. ¿Qué puedes hacer?</span></div><div className="choice-row"><button onClick={() => select('speak')}><span>a)</span> Decir que no quiere que le den besos y abrazos</button><button onClick={() => select('quiet')}><span>b)</span> No decir nada y callarse</button></div></>}</SceneFrame>;
}

function Shop({ coins, inventory, setCoins, setInventory }: { coins: number; inventory: string[]; setCoins: (coins: number) => void; setInventory: (items: string[]) => void }) {
  const items = [{ name: 'Camiseta sol', price: 15, icon: Shirt }, { name: 'Planta de menta', price: 20, icon: Sparkles }, { name: 'Lámpara nube', price: 25, icon: Sun }, { name: 'Cometa', price: 30, icon: Zap }, { name: 'Zapatillas aqua', price: 35, icon: PersonStanding }, { name: 'Sillón mullido', price: 40, icon: House }];
  const buy = (name: string, price: number): void => { if (coins >= price && !inventory.includes(name)) { setCoins(coins - price); setInventory([...inventory, name]); } };
  return <section className="shop-screen"><div className="shop-hero"><div><div className="eyebrow"><ShoppingBag size={15} /> Recompensas</div><h1>Pequeños objetos,<br /><em>grandes aventuras</em></h1><p>Usa tus monedas para hacer tu mundo todavía más tuyo.</p></div><div className="big-coin"><Coins size={26} /><strong>{coins}</strong><small>monedas disponibles</small></div></div><div className="shop-body"><div className="shop-tabs"><button className="active">Todo</button><button>Ropa</button><button>Casa</button><button>Mundo</button><span className="inventory-count"><Backpack size={16} /> {inventory.length} en inventario</span></div><div className="shop-grid">{items.map((item) => { const Icon = item.icon; const owned = inventory.includes(item.name); return <div className={`shop-item ${owned ? 'owned' : ''}`} key={item.name}><div className="shop-item-art"><Icon size={40} strokeWidth={1.5} /></div><strong>{item.name}</strong><div className="shop-item-buy">{owned ? <span><Check size={15} /> En tu inventario</span> : <button onClick={() => buy(item.name, item.price)} disabled={coins < item.price}><Coins size={15} /> {item.price}</button>}</div></div>; })}</div></div></section>;
}

function ProfessionalPanel({ notifications, setNotifications }: { notifications: Notification[]; setNotifications: (notifications: Notification[]) => void }) {
  const [activeStudent, setActiveStudent] = useState('ALU-024');
  const mark = (id: number): void => setNotifications(notifications.map((item) => item.id === id ? { ...item, status: 'Atendida' } : item));
  return <section className="professional-screen"><div className="pro-sidebar"><div className="pro-brand"><span className="brand-mark"><ShieldCheck size={19} /></span><div><strong>Aprende ASI</strong><small>Panel profesional</small></div></div><div className="pro-user"><div className="pro-avatar">LM</div><div><strong>Laura Martín</strong><small>Psicóloga · Grupo 2B</small></div><ChevronDown size={15} /></div><nav className="pro-nav"><button className="active"><Bell size={17} /> Notificaciones <span>{notifications.filter((item) => item.status === 'Pendiente').length}</span></button><button><Users size={17} /> Alumnado <span>25</span></button><button><BookOpen size={17} /> Actividades</button><button><MessageCircle size={17} /> Intervenciones</button></nav><div className="pro-sidebar-footer"><ShieldCheck size={16} /> Entorno de demostración</div></div><div className="pro-main"><div className="pro-topbar"><div><div className="eyebrow">SUPERVISIÓN EDUCATIVA</div><h1>Hola, Laura <span>·</span></h1><p>Aquí tienes el pulso de tu grupo hoy.</p></div><div className="pro-top-actions"><button className="icon-button"><Settings size={18} /></button><div className="pro-notification"><Bell size={19} /><i /></div></div></div><div className="pro-stats"><div><span className="stat-icon coral"><Bell size={18} /></span><div><strong>{notifications.filter((item) => item.status === 'Pendiente').length}</strong><small>requieren atención</small></div></div><div><span className="stat-icon blue"><Users size={18} /></span><div><strong>25</strong><small>alumnos ficticios</small></div></div><div><span className="stat-icon green"><Check size={18} /></span><div><strong>68%</strong><small>progreso del grupo</small></div></div></div><div className="pro-content-grid"><div className="pro-notifications"><div className="pro-section-title"><div><h2>Notificaciones de acompañamiento</h2><p>Solo visibles para el equipo profesional.</p></div><button className="filter-button">Últimas primero <ChevronDown size={14} /></button></div>{notifications.length === 0 ? <div className="empty-notifications"><Bell size={28} /><strong>Todo tranquilo por aquí</strong><span>Las solicitudes de acompañamiento aparecerán aquí.</span></div> : notifications.map((item) => <div className={`notification-card ${item.status === 'Atendida' ? 'resolved' : ''}`} key={item.id}><div className="notification-alert"><Bell size={17} /></div><div className="notification-card-body"><div className="notification-card-heading"><span>{item.student} <b>·</b> Aprende ASI</span><time>{item.time}</time></div><strong>Escenario: {item.scene}</strong><p>Estado: <b>{item.status === 'Pendiente' ? 'Acompañamiento psicológico solicitado' : 'Acompañamiento atendido'}</b></p><div className="notification-action"><span><ArrowRight size={14} /> Acción sugerida: {item.action}</span><div><button>Ver actividad</button><button>Iniciar acompañamiento</button><button onClick={() => mark(item.id)}>{item.status === 'Pendiente' ? 'Marcar como atendida' : 'Atendida'}</button></div></div></div></div>)}</div><div className="student-list"><div className="pro-section-title"><div><h2>Alumnado</h2><p>25 participantes ficticios</p></div><button className="icon-button"><Plus size={17} /></button></div><div className="student-search"><Menu size={15} /> Buscar participante</div>{studentNames.map((name, index) => <button className={`student-row ${activeStudent === `ALU-${String(index + 1).padStart(3, '0')}` ? 'active' : ''}`} key={name} onClick={() => setActiveStudent(`ALU-${String(index + 1).padStart(3, '0')}`)}><span className={`student-mini mini-${index % 5}`} /> <span><strong>{name}</strong><small>ALU-{String(index + 1).padStart(3, '0')}</small></span><b>{index === 23 ? '72%' : `${48 + (index * 7) % 45}%`}</b></button>)}</div></div><div className="pro-disclaimer"><ShieldCheck size={16} /><span>Las respuestas del videojuego no constituyen un diagnóstico ni permiten confirmar una situación de abuso. Cualquier valoración requiere intervención profesional.</span></div></div></section>;
}

function Finish({ avatar, monster, places, coins, completed, profileName, setProfileName, onMap }: { avatar: Avatar; monster: Monster; places: Place[]; coins: number; completed: string[]; profileName: string; setProfileName: (name: string) => void; onMap: () => void }) {
  return <section className="finish-screen"><div className="finish-header"><div><div className="eyebrow"><Trophy size={15} /> Aventura completada</div><h1>Lo has hecho <em>genial</em>, {profileName}</h1><p>Has recorrido tu mundo, tomado decisiones y aprendido que siempre puedes pedir ayuda.</p></div><div className="medal"><div><Sparkles size={28} /><strong>ASI</strong></div><span>Explorador/a<br />de confianza</span></div></div><div className="finish-grid"><div className="finish-card player-card"><div className="finish-card-title"><span>Tu personaje</span><button className="icon-button"><Pencil size={15} /></button></div><AvatarPreview avatar={avatar} /><label className="name-edit">Nombre ficticio<input value={profileName} onChange={(event) => setProfileName(event.target.value)} /></label><div className="mini-monster"><MonsterPreview monster={monster} compact /><span>Mi monstruo personalizado</span></div></div><div className="finish-card summary-card"><div className="finish-card-title"><span>Tu recorrido</span><span className="completion-badge"><Check size={14} /> Completado</span></div><div className="summary-stats"><div><strong>{completed.length || 12}</strong><small>actividades</small></div><div><strong>{coins}</strong><small>monedas</small></div><div><strong>5</strong><small>lugares</small></div></div><div className="learning-list"><strong>Aprendizajes adquiridos</strong><span><Check size={14} /> Mi cuerpo me pertenece</span><span><Check size={14} /> Puedo expresar mis límites</span><span><Check size={14} /> Puedo hablar con una persona de confianza</span><span><Check size={14} /> La responsabilidad de proteger corresponde a los adultos</span></div></div><div className="finish-card pass-card"><div className="digital-pass"><div className="pass-top"><span className="brand-mark"><Sparkles size={16} /></span><strong>Aprende ASI</strong><span>2026</span></div><div className="pass-body"><AvatarPreview avatar={avatar} compact /><div><small>CARNET DIGITAL</small><h3>{profileName}</h3><p>Reconocimiento de participación</p><div className="pass-line" /></div></div><div className="pass-footer"><span>Prototipo académico</span><span>07 · 12 · 2026</span></div></div><button className="secondary-button" onClick={() => window.print()}><Pencil size={16} /> Imprimir carnet y medalla</button></div></div><div className="finish-quote"><span>“</span><p>Mis emociones son importantes.<br /><b>Siempre merezco que me escuchen y me protejan.</b></p><span>”</span></div><button className="back-link center" onClick={onMap}><Map size={16} /> Volver a mi mundo</button></section>;
}

function DemoMode({ avatar, monster, coins, setScreen, reward, addNotification, notifications, onReset }: { avatar: Avatar; monster: Monster; coins: number; setScreen: (screen: Screen) => void; reward: (key: string, amount?: number) => void; addNotification: (scene: string) => void; completed: string[]; demoMode: boolean; notifications: Notification[]; onReset: () => void }) {
  const quickActions: { label: string; screen: Screen; icon: IconComponent }[] = [{ label: 'Creación del avatar', screen: 'avatar', icon: UserRound }, { label: 'Personalización del monstruo', screen: 'monster', icon: Sparkles }, { label: 'Creación de los cinco lugares', screen: 'world', icon: Map }, { label: 'Mapa personalizado', screen: 'map', icon: Map }, { label: 'Rutina de la mañana', screen: 'morning', icon: Sun }, { label: 'Trayecto al colegio', screen: 'morning', icon: Bus }, { label: 'Escena de los secretos', screen: 'school', icon: MessageCircle }, { label: 'Reunión familiar', screen: 'reunion', icon: House }, { label: 'Respeto de los límites', screen: 'boundaries', icon: ShieldCheck }, { label: 'Tienda de recompensas', screen: 'shop', icon: ShoppingBag }, { label: 'Medalla y carnet', screen: 'finish', icon: Trophy }];
  return <section className="demo-screen"><div className="demo-left"><div className="demo-header"><div><div className="eyebrow"><Zap size={15} /> MODO PRESENTACIÓN</div><h1>Demo para <em>exposición</em></h1><p>Recorre cualquier parte de Aprende ASI sin completar la partida desde el principio.</p></div><button className="secondary-button" onClick={onReset}><RefreshCcw size={16} /> Reiniciar demo</button></div><div className="demo-status"><div><span className="status-dot live" /> Partida activa</div><div><Coins size={16} /> {coins} monedas</div><div><Bell size={16} /> {notifications.filter((item) => item.status === 'Pendiente').length} avisos</div></div><div className="quick-grid">{quickActions.map(({ label, screen: target, icon: Icon }) => <button key={label} onClick={() => setScreen(target)}><span><Icon size={19} /></span><strong>{label}</strong><ArrowRight size={15} /></button>)}</div><div className="demo-shortcuts"><button onClick={() => setScreen('professional')}><ShieldCheck size={17} /> Abrir panel profesional</button><span>Haz una elección de acompañamiento en cualquier escena para verla aparecer a la derecha.</span></div></div><div className="demo-right"><div className="split-label"><span><span className="status-dot live" /> PANEL EN DIRECTO</span><span>Sin datos reales</span></div><div className="split-panel"><div className="split-panel-heading"><div className="pro-avatar">LM</div><div><strong>Laura Martín</strong><small>Psicóloga · Panel profesional</small></div><Bell size={19} /></div><div className="split-stats"><div><strong>{notifications.filter((item) => item.status === 'Pendiente').length}</strong><span>avisos nuevos</span></div><div><strong>68%</strong><span>avance del grupo</span></div></div><div className="live-notice"><div className="notification-alert"><Bell size={16} /></div><div><small>ACTUALIZACIÓN EN DIRECTO</small><strong>{notifications.length ? `Participante ${notifications[0].student}` : 'El panel está preparado'}</strong><p>{notifications.length ? notifications[0].scene : 'Las notificaciones aparecerán aquí cuando un jugador solicite ayuda.'}</p></div></div><div className="split-student"><div className="student-mini mini-3" /><div><strong>Alex · ALU-024</strong><small>Progreso de demostración</small></div><b>72%</b></div><div className="split-foot"><ShieldCheck size={16} /> Las respuestas nunca son un diagnóstico</div></div></div></section>;
}

function SettingsModal({ sound, setSound, onClose }: { sound: boolean; setSound: (sound: boolean) => void; onClose: () => void }) {
  return <div className="settings-modal-backdrop" onClick={onClose}><div className="settings-modal" onClick={(event) => event.stopPropagation()}><div className="settings-modal-head"><div><div className="eyebrow"><Settings size={15} /> Configuración</div><h2>Prepara tu aventura</h2></div><button className="icon-button" onClick={onClose}><X size={17} /></button></div><button className="settings-toggle" onClick={() => setSound(!sound)}><span><Volume2 size={18} /><span><strong>Sonido ambiente</strong><small>Música y efectos de interacción</small></span></span><b className={sound ? 'on' : ''}><i /></b></button><div className="settings-safe"><ShieldCheck size={17} /><span><strong>Entorno protegido</strong><small>Esta demo solo usa datos ficticios y se guarda en este navegador.</small></span></div><button className="primary-button full" onClick={onClose}>Guardar preferencias</button></div></div>;
}

function FooterNav({ setScreen }: { setScreen: (screen: Screen) => void }) {
  return <footer className="game-footer"><button onClick={() => setScreen('map')}><Map size={17} /> Mi mundo</button><button onClick={() => setScreen('shop')}><ShoppingBag size={17} /> Tienda</button><button onClick={() => setScreen('professional')}><ShieldCheck size={17} /> Panel profesional</button><span>Aprende ASI · prototipo académico</span></footer>;
}

export default App;
