// ── Search index ──
const searchIndex = [
  { id: 'internet',           title: 'Vad är internet?',                     cat: 'Grunderna',              icon: '🌐', keywords: 'internet paket routing isp tcp/ip globalt nätverk' },
  { id: 'ip-adress',          title: 'IP-adresser',                          cat: 'Grunderna',              icon: '🔢', keywords: 'ip adress ipv4 ipv6 offentlig privat statisk dynamisk dhcp 192.168' },
  { id: 'router',             title: 'Router & brandvägg',                   cat: 'Grunderna',              icon: '📡', keywords: 'router brandvägg nat portvidarebefordran dhcp wpa3 qos' },
  { id: 'nat',                title: 'NAT – Nätverksadressöversättning',     cat: 'Grunderna',              icon: '🔄', keywords: 'nat nätverksadressöversättning typ1 typ2 typ3 öppen strikt måttlig' },
  { id: 'dns',                title: 'DNS – Domännamnsystemet',              cat: 'Grunderna',              icon: '📖', keywords: 'dns domännamn resolver namnserver 1.1.1.1 8.8.8.8 cloudflare google' },
  { id: 'topologier',         title: 'Nätverkstopologier',                   cat: 'Nätverkstyper',          icon: '🕸️', keywords: 'topologi stjärna bus ring mesh träd hybrid' },
  { id: 'protokoll',          title: 'Protokoll & portar',                   cat: 'Nätverkstyper',          icon: '🔗', keywords: 'protokoll tcp udp http https smtp ftp port 80 443 22 53' },
  { id: 'p2p-intro',          title: 'Vad är peer-to-peer-nätverk?',         cat: 'P2P & IP-sekretess',     icon: '🔄', keywords: 'peer to peer p2p direktanslutning dedikerad server latens' },
  { id: 'p2p-public-ip',      title: 'P2P via offentlig IP-adress',          cat: 'P2P & IP-sekretess',     icon: '🔓', keywords: 'nat traversal hole punching stun signaleringsserver p2p direkt' },
  { id: 'risker',             title: 'Risker med IP-delning',                cat: 'P2P & IP-sekretess',     icon: '⚠️', keywords: 'dos ddos attack risk ip delning geolokalisering port skanning' },
  { id: 'rele',               title: 'Reläanslutningar',                     cat: 'P2P & IP-sekretess',     icon: '🔀', keywords: 'relä turn relay indirekt nat traversal misslyckades' },
  { id: 'skydda',             title: 'Skydda din IP-adress',                 cat: 'P2P & IP-sekretess',     icon: '🛡️', keywords: 'vpn skydda ip privat dölja förhindra vpn leverantör' },
  { id: 'steam-ip',           title: 'Delar Steam din IP?',                  cat: 'Steam & spelnätverk',    icon: '🎮', keywords: 'steam ip dela valve relä röstchatt plattform' },
  { id: 'steam-api',          title: 'Steam Networking API',                 cat: 'Steam & spelnätverk',    icon: '⚙️', keywords: 'steam api isteamnetworkingsockets sdr datagram relay backbone' },
  { id: 'steam-installningar',title: 'Steam nätverksinställningar',          cat: 'Steam & spelnätverk',    icon: '⚙️', keywords: 'steam inställningar aldrig alltid standard vänner ip-delning' },
  { id: 'steam-mal',          title: 'Steams mål för P2P',                   cat: 'Steam & spelnätverk',    icon: '🎯', keywords: 'steam mål p2p sekretess prestanda relä direktanslutning' },
  { id: 'isp-intro',          title: 'Hur ISP:er fungerar',                  cat: 'Internetleverantörer',   icon: '🏢', keywords: 'isp internetleverantör fiber kabel mobilnät dsl accessnät ont modem flöde anslutning' },
  { id: 'isp-kontroll',       title: 'Vad ISP:n kan styra',                  cat: 'Internetleverantörer',   icon: '⚙️', keywords: 'isp fjärrstyrning tr-069 ont bridge mode router kontroll firmware brandvägg cgnat insyns' },
  { id: 'isp-nat-cgnat',      title: 'NAT, CGNAT & bridge mode',             cat: 'Internetleverantörer',   icon: '🔄', keywords: 'nat cgnat bridge mode port forwarding dubbel nat 100.64 privat ip felsökning publik ipv4' },
  { id: 'isp-transit-peering',title: 'Transit & peering',                    cat: 'Internetleverantörer',   icon: '🤝', keywords: 'transit peering ixp netnod settlement-free internetknutpunkt upstream backbone kostnad' },
  { id: 'isp-tier1',          title: 'Tier 1-nät & backbone',                cat: 'Internetleverantörer',   icon: '🌍', keywords: 'tier1 tier2 tier3 backbone arelion lumen cogent as1299 as3356 hierarki global kedja' },
  { id: 'isp-backbone',       title: 'Internet-backbonet',                  cat: 'Internetleverantörer',   icon: '🌊', keywords: 'backbone stamnät fiberoptik undervattenskabel pop ixp bgp datacenter redundans tier1 tier2 tier3 at&t verizon arelion lumen cogent google meta microsoft amazon interkontinental 200tbps ankare sabotage glasfiber' },
  { id: 'isp-dns-root',       title: 'DNS-rootnycklar',                      cat: 'Internetleverantörer',   icon: '🔑', keywords: 'dns root ksk dnssec key signing key tcr trusted community representatives kill switch myt icann iana' },
  { id: 'isp-centralisering', title: 'Är internet en server?',               cat: 'Internetleverantörer',   icon: '🌐', keywords: 'internet server centraliserad distribuerad anycast datacenter inte en server robust' },
  { id: 'isp-egen',           title: 'Bli din egen ISP',                     cat: 'Internetleverantörer',   icon: '🚀', keywords: 'egen isp starta wisp asn ripe ncc bgp pts anmälan ipv6 ipv4 lir sponsring transit peering sverige' },
  { id: 'ordlista',           title: 'Ordlista',                             cat: 'Referens',               icon: '📖', keywords: 'ordlista definitioner termer begrepp förklaring' },
  { id: 'cyber-intro',        title: 'Cybersäkerhet – grundkoncept',         cat: 'Cybersäkerhet',           icon: '🔒', keywords: 'cybersäkerhet konfidentialitet integritet tillgänglighet autenticitet spårbarhet cia socio-tekniskt system säkerhetsmål' },
  { id: 'cyber-crime',        title: 'Cyber Crime',                          cat: 'Cybersäkerhet',           icon: '🦹', keywords: 'cyberbrott cyber crime intrång malware initial access broker botnet monetisering forensik attribution ekosystem' },
  { id: 'cyber-money',        title: 'Money Making Threats',                 cat: 'Cybersäkerhet',           icon: '💰', keywords: 'ransomware utpressning bec business email compromise credential theft banking fraud pengar ekonomiska hot pipeline' },
  { id: 'cyber-darkweb',      title: 'Dark Web',                             cat: 'Cybersäkerhet',           icon: '🕶️', keywords: 'dark web tor darknet overlay anonymitet läckage credential monitoring brand threat intelligence marknadsplats' },
  { id: 'cyber-net-basics',   title: 'Networking Basics',                    cat: 'Cybersäkerhet',           icon: '🌐', keywords: 'nätverk ip subnetting routing switching nat dhcp dns portar protokoll reachability segmentering' },
  { id: 'cyber-net-layer',    title: 'Network Layer',                        cat: 'Cybersäkerhet',           icon: '🔗', keywords: 'nätverkslager ip ipv4 ipv6 routingtabell next hop icmp ttl fragmentering subnät prefix segmentering' },
  { id: 'cyber-net-transport','title': 'Network Transport',                  cat: 'Cybersäkerhet',           icon: '📡', keywords: 'transportlager tcp udp three-way handshake session port state brandvägg stateful flow control' },
  { id: 'cyber-firewalls',    title: 'Firewalls',                            cat: 'Cybersäkerhet',           icon: '🧱', keywords: 'brandvägg firewall stateless stateful application layer microsegmentation cloud security group policy attackyta' },
  { id: 'cyber-webapp',       title: 'Web Applications',                     cat: 'Cybersäkerhet',           icon: '🖥️', keywords: 'webbapplikation http https api session token cookies cors csrf oauth identitet backend frontend trust boundary' },
  { id: 'cyber-scanning',     title: 'Mapping & Port Scanning',              cat: 'Cybersäkerhet',           icon: '🗺️', keywords: 'portskanning kartläggning nmap asset discovery attack surface management shadow it exponering nmap synlighet' },
  { id: 'cyber-net-attacks',  title: 'Network Attacks',                      cat: 'Cybersäkerhet',           icon: '⚔️', keywords: 'nätverksattacker sniffing spoofing replay session hijacking dos ddos lateral movement segmentering' },
  { id: 'cyber-webapp-attacks','title': 'Web Application Attacks',           cat: 'Cybersäkerhet',           icon: '💉', keywords: 'sql injection xss csrf ssrf idor business logic access control deserialization owasp webbsårbarheter' },
  { id: 'cyber-wifi',         title: 'WiFi Attacks',                         cat: 'Cybersäkerhet',           icon: '📶', keywords: 'wifi wpa3 trådlöst rogue ap evil twin autentisering klientisolering nätverksseparation vlan' },
  { id: 'cyber-passwords',    title: 'Passwords',                            cat: 'Cybersäkerhet',           icon: '🔑', keywords: 'lösenord password hashing bcrypt argon2 salt credential stuffing phishing mfa entropi identitet' },
  { id: 'cyber-pentest',      title: 'Penetration Testing & Social Engineering', cat: 'Cybersäkerhet',      icon: '🎯', keywords: 'penetrationstest pentest social engineering phishing scoping attack surface verifiering rapport' },
  { id: 'cyber-secops',       title: 'Security Operations',                  cat: 'Cybersäkerhet',           icon: '📊', keywords: 'soc security operations loggning telemetri detection engineering alert triage threat hunting mttd mttr dwell time' },
  { id: 'cyber-ir',           title: 'Incident Response',                    cat: 'Cybersäkerhet',           icon: '🚨', keywords: 'incidenthantering incident response containment eradication recovery lessons learned root cause persistence' },
  { id: 'cyber-model',        title: 'Hur allt hänger ihop',                 cat: 'Cybersäkerhet',           icon: '🧩', keywords: 'systemmodell domäner infrastruktur identitet hotaktörer operationer beroenden integration' },
  { id: 'cyber-example',      title: 'Practical Example – Kundportal',       cat: 'Cybersäkerhet',           icon: '🏗️', keywords: 'praktiskt exempel kundportal pipeline steg hotmodell dns https sessioner telemetri incident' },
  { id: 'cyber-limits',       title: 'Risker & begränsningar',               cat: 'Cybersäkerhet',           icon: '⚠️', keywords: 'begränsningar operativ kompetens implementation frånvaro fynd dynamisk säkerhet mänskligt beteende' },
  { id: 'cyber-table',        title: 'Styrkor & begränsningar per delområde', cat: 'Cybersäkerhet',          icon: '📋', keywords: 'jämförelse styrkor svagheter delområde summering slutsats tillitsbrott arkitektur' },
  { id: 'itsec-intro',        title: 'Vad är it-säkerhet?',                  cat: 'It-säkerhet & Nätverk',  icon: '🛡️', keywords: 'it-säkerhet cia konfidentialitet integritet tillgänglighet autenticitet icke-förnekbarhet spårbarhet resiliens nätverk' },
  { id: 'itsec-threat-model', title: 'Threat Model',                          cat: 'It-säkerhet & Nätverk',  icon: '🎯', keywords: 'hotmodell threat model vad skyddar mot vem hur skada angripare botnät insider statlig aktör' },
  { id: 'itsec-defense-depth','title': 'Defense in Depth',                   cat: 'It-säkerhet & Nätverk',  icon: '🧅', keywords: 'defense in depth skyddslager djupförsvar mfa patch härdning brandvägg kryptering backup' },
  { id: 'itsec-aaa',          title: 'Autentisering, Auktorisation & Accounting', cat: 'It-säkerhet & Nätverk', icon: '🪪', keywords: 'autentisering auktorisation accounting aaa identitet behörighet logg revisionskedja siem fido2 webauthn' },
  { id: 'itsec-least-priv',   title: 'Minsta privilegium & Trust Boundaries', cat: 'It-säkerhet & Nätverk',  icon: '🔑', keywords: 'least privilege minsta privilegium trust boundary gräns tillit container api admin segment' },
  { id: 'itsec-crypto',       title: 'Kryptering',                            cat: 'It-säkerhet & Nätverk',  icon: '🔐', keywords: 'kryptering symmetrisk asymmetrisk aes rsa ecc tls nyckeldistribution publik privat nyckel session' },
  { id: 'itsec-integrity',    title: 'Integritet & Digitala Signaturer',      cat: 'It-säkerhet & Nätverk',  icon: '✅', keywords: 'integritet hashfunktion hmac digital signatur certifikat pki sha256 kodsignering tls manipulering' },
  { id: 'itsec-risk',         title: 'Säkerhet som sannolikhetsproblem',      cat: 'It-säkerhet & Nätverk',  icon: '📊', keywords: 'risk sannolikhet attackkostnad exponering sårbarhet detektion återställning incitament riskhantering' },
  { id: 'itsec-osi',          title: 'OSI och TCP/IP-modellen',               cat: 'It-säkerhet & Nätverk',  icon: '🔗', keywords: 'osi tcpip lager länk internet transport applikation ethernet ip tcp udp http dns' },
  { id: 'itsec-ip-routing',   title: 'IP, Routing & Nätverkslogik',           cat: 'It-säkerhet & Nätverk',  icon: '🗺️', keywords: 'ip routing routingtabell ospf rip bgp autonomt system paket adressering ipv4 ipv6' },
  { id: 'itsec-bgp',          title: 'BGP och säkerhet',                      cat: 'It-säkerhet & Nätverk',  icon: '🌍', keywords: 'bgp border gateway protocol route hijacking route leak prefix rpki tillit nätoperatör internet' },
  { id: 'itsec-tcp',          title: 'TCP och säkerhetsimplikationer',        cat: 'It-säkerhet & Nätverk',  icon: '📡', keywords: 'tcp session handshake syn flood stateful brandvägg reset injection sequence number tillståndsfullt' },
  { id: 'itsec-udp',          title: 'UDP och säkerhetsimplikationer',        cat: 'It-säkerhet & Nätverk',  icon: '📡', keywords: 'udp stateless spoofing amplification ddos dns ntp ssdp overhead latens realtid' },
  { id: 'itsec-dns',          title: 'DNS – Telefonkatalog och attackyta',    cat: 'It-säkerhet & Nätverk',  icon: '📖', keywords: 'dns domännamn resolver spoofing cache poisoning tunneling dnssec dot doh domänkapning' },
  { id: 'itsec-nat-seg',      title: 'NAT, Segmentering & Intern kontroll',   cat: 'It-säkerhet & Nätverk',  icon: '🔄', keywords: 'nat segmentering dmz vlan klientnät servernät adminnät iot gästnät lateral rörelse' },
  { id: 'itsec-firewall',     title: 'Brandväggar – mer än att blockera portar', cat: 'It-säkerhet & Nätverk', icon: '🧱', keywords: 'brandvägg firewall packet filter stateful proxy layer7 identity-aware policy regel port protokoll' },
  { id: 'itsec-ids-ips',      title: 'IDS, IPS & Nätverksövervakning',       cat: 'It-säkerhet & Nätverk',  icon: '👁️', keywords: 'ids ips ndr intrusion detection prevention nätverksövervakning beaconing lateral rörelse exfiltration' },
  { id: 'itsec-relation',     title: 'Hur it-säkerhet och nätverk hänger ihop', cat: 'It-säkerhet & Nätverk', icon: '🔗', keywords: 'samband nätverk säkerhet credential vpn ssh segmentering tls loggning korrelation incident' },
  { id: 'itsec-example',      title: 'Praktiskt exempel – https://example.com', cat: 'It-säkerhet & Nätverk', icon: '🏗️', keywords: 'exempel webbförfrågan dns routing tcp tls http server loggning arp spoofing injection' },
  { id: 'itsec-principles',   title: 'Viktiga säkerhetsprinciper',            cat: 'It-säkerhet & Nätverk',  icon: '⭐', keywords: 'zero trust segmentering microsegmentation observability forensik verifiering minsta behörighet anta intrång' },
  { id: 'itsec-limits',       title: 'Risker & begränsningar',                cat: 'It-säkerhet & Nätverk',  icon: '⚠️', keywords: 'begränsningar phishing felkonfiguration komplexitet kryptering intern trafik detektion prevention recovery' },
  { id: 'itsec-table',        title: 'Pros & Cons – Nätverksarkitektur',      cat: 'It-säkerhet & Nätverk',  icon: '📋', keywords: 'platt nätverk segmenterat zero trust arkitektur jämförelse fördelar nackdelar' },
  { id: 'itsec-summary',      title: 'Sammanfattning',                        cat: 'It-säkerhet & Nätverk',  icon: '📄', keywords: 'sammanfattning it-säkerhet nätverk kryptografi riskanalys forensik arkitektur kontroller identitet' },
];

// ── Category map for data-cat matching ──
// English: take titles from the translated headings and add the section text to the keywords
(function(){
  const CAT_EN = {'Grunderna':'Basics','Internetleverantörer':'Internet providers','Nätverkstyper':'Network types','P2P & IP-sekretess':'P2P & IP privacy','Steam & spelnätverk':'Steam & game networking','Referens':'Reference','Cybersäkerhet':'Cybersecurity','It-säkerhet & Nätverk':'IT security & networks'};
  searchIndex.forEach(e => {
    const s = document.getElementById(e.id);
    if (s) { const h = s.querySelector('h2'); if (h) e.title = h.textContent.replace(/^\d+(\.\d+)?\.?\s+/, ''); e.keywords += ' ' + s.textContent.toLowerCase().replace(/\s+/g, ' ').slice(0, 600); }
    e.cat = CAT_EN[e.cat] || e.cat;
  });
})();
const catMap = {
  grunderna:    ['internet','ip-adress','router','nat','dns'],
  isp:          ['isp-intro','isp-kontroll','isp-nat-cgnat','isp-transit-peering','isp-tier1','isp-backbone','isp-dns-root','isp-centralisering','isp-egen'],
  natverktyper: ['topologier','protokoll'],
  p2p:          ['p2p-intro','p2p-public-ip','risker','rele','skydda'],
  steam:        ['steam-ip','steam-api','steam-installningar','steam-mal'],
  referens:     ['ordlista'],
  'cybersäkerhet': ['cyber-intro','cyber-crime','cyber-money','cyber-darkweb','cyber-net-basics','cyber-net-layer','cyber-net-transport','cyber-firewalls','cyber-webapp','cyber-scanning','cyber-net-attacks','cyber-webapp-attacks','cyber-wifi','cyber-passwords','cyber-pentest','cyber-secops','cyber-ir','cyber-model','cyber-example','cyber-limits','cyber-table'],
  'it-säkerhet':  ['itsec-intro','itsec-threat-model','itsec-defense-depth','itsec-aaa','itsec-least-priv','itsec-crypto','itsec-integrity','itsec-risk','itsec-osi','itsec-ip-routing','itsec-bgp','itsec-tcp','itsec-udp','itsec-dns','itsec-nat-seg','itsec-firewall','itsec-ids-ips','itsec-relation','itsec-example','itsec-principles','itsec-limits','itsec-table','itsec-summary'],
};

const catLabels = {
  alla:         '📄 All sections',
  grunderna:    '🌐 Basics',
  isp:          '🏢 Internet providers',
  natverktyper: '🔗 Network types',
  p2p:          '🔄 Peer-to-peer & IP privacy',
  steam:        '🎮 Steam & game networking',
  referens:     '📖 Reference',
  'cybersäkerhet': '🔒 Cybersecurity',
  'it-säkerhet':   '🛡️ IT security & networks',
};

// ── State ──
let activeCat = 'alla';

// ── Category filtering ──
function setCat(cat) {
  activeCat = cat;

  // Update URL without reload
  const url = new URL(window.location);
  if (cat === 'alla') url.searchParams.delete('cat');
  else url.searchParams.set('cat', cat);
  history.replaceState({}, '', url);

  // Update buttons
  document.querySelectorAll('.cat-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.cat === cat);
  });

  // Show/hide sections
  const sections = document.querySelectorAll('section[data-cat]');
  const allowed = cat === 'alla' ? null : (catMap[cat] || []);
  sections.forEach(s => {
    if (!allowed || allowed.includes(s.id)) {
      s.classList.remove('hidden');
    } else {
      s.classList.add('hidden');
    }
  });

  // Update banner
  document.getElementById('cat-label').textContent = catLabels[cat] || cat;

  // Clear search
  document.getElementById('search-input').value = '';
  document.getElementById('search-results').style.display = 'none';

  // Rebuild right-panel TOC after DOM settles
  setTimeout(buildToc, 0);
}

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => setCat(btn.dataset.cat));
});

// Apply initial cat
setCat(activeCat);

// ── Search ──
const searchInput  = document.getElementById('search-input');
const searchBox    = document.getElementById('search-results');
const noResult     = document.getElementById('search-no-result');

function doSearch(q) {
  q = q.trim().toLowerCase();
  if (!q) { searchBox.style.display = 'none'; return; }

  const results = searchIndex.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.keywords.toLowerCase().includes(q) ||
    item.cat.toLowerCase().includes(q)
  );

  // Clear previous results (keep no-result div)
  Array.from(searchBox.children).forEach(c => {
    if (c.id !== 'search-no-result') c.remove();
  });

  if (!results.length) {
    noResult.style.display = 'block';
  } else {
    noResult.style.display = 'none';
    results.forEach(item => {
      const a = document.createElement('a');
      a.href = '#' + item.id;
      // Highlight the matching substring in the title
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const highlighted = item.title.replace(new RegExp(`(${escaped})`, 'gi'),
        '<mark>$1</mark>');
      a.innerHTML = `
        <span class="res-icon">${item.icon}</span>
        <div>
          <div class="res-title">${highlighted}</div>
          <div class="res-cat">${item.cat}</div>
        </div>`;
      a.addEventListener('click', () => {
        searchBox.style.display = 'none';
        searchInput.value = '';
        // Show the section's category
        const ownerCat = Object.entries(catMap).find(([k, ids]) => ids.includes(item.id));
        if (ownerCat) setCat(ownerCat[0]);
        else setCat('alla');
        setTimeout(() => {
          const el = document.getElementById(item.id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      });
      searchBox.insertBefore(a, noResult);
    });
  }

  searchBox.style.display = 'block';
}

searchInput.addEventListener('input', e => doSearch(e.target.value));
searchInput.addEventListener('keydown', e => {
  if (e.key === 'Escape') { searchBox.style.display = 'none'; searchInput.value = ''; }
});
document.addEventListener('click', e => {
  if (!searchInput.contains(e.target) && !searchBox.contains(e.target)) {
    searchBox.style.display = 'none';
  }
});

// ── Active nav on scroll ──
const navLinks = document.querySelectorAll('.nav-sub a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const a = document.querySelector(`.nav-sub a[href="#${entry.target.id}"]`);
      if (a) a.classList.add('active');
    }
  });
}, { rootMargin: '-20% 0px -70% 0px' });

document.querySelectorAll('section[id]').forEach(s => observer.observe(s));

// ── Keyboard shortcut: Ctrl+K or / focuses search ──
const kbdBadge = document.getElementById('search-kbd');
document.addEventListener('keydown', e => {
  const tag = document.activeElement.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  } else if (e.key === '/') {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
});
searchInput.addEventListener('focus', () => { if (kbdBadge) kbdBadge.style.opacity = '0'; });
searchInput.addEventListener('blur',  () => {
  if (kbdBadge && !searchInput.value) kbdBadge.style.opacity = '1';
});

// ── Build right-panel TOC ──
function buildToc() {
  const tocList  = document.getElementById('toc-list');
  const readSpan = document.getElementById('read-time');
  const cntSpan  = document.getElementById('toc-count');
  if (!tocList) return;

  const visible = Array.from(document.querySelectorAll('section[id]:not(.hidden)'));
  tocList.innerHTML = '';

  visible.forEach(sec => {
    const h2 = sec.querySelector('h2');
    if (!h2) return;
    const li = document.createElement('li');
    const a  = document.createElement('a');
    a.href        = '#' + sec.id;
    a.textContent = h2.textContent;
    a.dataset.id  = sec.id;
    a.addEventListener('click', e => {
      e.preventDefault();
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    li.appendChild(a);
    tocList.appendChild(li);
  });

  if (cntSpan) cntSpan.textContent = visible.length;

  // Estimate reading time from visible text
  const words = document.getElementById('main-content').innerText.split(/\s+/).length;
  if (readSpan) readSpan.textContent = Math.max(1, Math.round(words / 200));
}

// ── TOC scroll-sync ──
const tocObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const a = document.querySelector(`#toc-list a[data-id="${entry.target.id}"]`);
    if (!a) return;
    if (entry.isIntersecting) {
      document.querySelectorAll('#toc-list a').forEach(x => x.classList.remove('toc-active'));
      a.classList.add('toc-active');
    }
  });
}, { rootMargin: '-15% 0px -75% 0px' });

document.querySelectorAll('section[id]').forEach(s => tocObs.observe(s));

buildToc();

// ── Light / Dark theme toggle ──
const themeToggle = document.getElementById('theme-toggle');
let savedTheme = 'dark'; try { savedTheme = localStorage.getItem('docs-theme') || 'dark'; } catch (e) {}
document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('docs-theme', next); } catch (e) {}
});

// ── Copy buttons for .diagram blocks ──
function addCopyButtons() {
  document.querySelectorAll('.diagram').forEach(block => {
    const wrapper = document.createElement('div');
    wrapper.className = 'copy-wrapper';
    block.parentNode.insertBefore(wrapper, block);
    wrapper.appendChild(block);

    const btn = document.createElement('button');
    btn.className   = 'copy-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy to clipboard');
    wrapper.appendChild(btn);

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(block.innerText);
        btn.textContent = 'Copied ✓';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
      } catch {
        btn.textContent = 'Failed';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      }
    });
  });
}
addCopyButtons();

// ── Mobile drawer ──
const menuToggle  = document.getElementById('menu-toggle');
const navOverlay  = document.getElementById('nav-overlay');
const sidebarEl   = document.getElementById('sidebar');

function openDrawer() {
  sidebarEl.classList.add('open');
  navOverlay.classList.add('open');
  menuToggle.classList.add('open');
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  sidebarEl.classList.remove('open');
  navOverlay.classList.remove('open');
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

menuToggle.addEventListener('click', () => {
  sidebarEl.classList.contains('open') ? closeDrawer() : openDrawer();
});
navOverlay.addEventListener('click', closeDrawer);

// Close drawer when a nav link is tapped on mobile
document.querySelectorAll('#sidebar a, #sidebar .cat-btn').forEach(el => {
  el.addEventListener('click', () => {
    if (window.innerWidth <= 768) closeDrawer();
  });
});

// Close on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) closeDrawer();
});

// ── Language switch: remember the choice and keep the current section ──
document.querySelectorAll('.lang-sw a').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  try { localStorage.setItem('docs-lang', a.dataset.l);  localStorage.setItem("kit-lang", a.dataset.l); } catch (err) {}
  location.href = a.getAttribute('href') + location.hash;
}));
