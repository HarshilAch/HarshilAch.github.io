import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  MapPin, 
  Search, 
  Building2, 
  GraduationCap, 
  DollarSign, 
  Percent, 
  Award, 
  Heart, 
  ArrowUpDown, 
  X, 
  ExternalLink, 
  ChevronRight, 
  Sparkles, 
  Users, 
  BarChart3,
  Bookmark,
  School,
  Compass,
  Info,
  Loader2,
  SlidersHorizontal,
  Globe,
  Database,
  KeyRound,
  RefreshCw
} from 'lucide-react';

// Metadata for all 50 US States + DC
const STATE_INFO = {
  ALL: { name: 'All States (Nationwide)', capital: 'USA', region: 'All' },
  AL: { name: 'Alabama', capital: 'Montgomery', region: 'South' },
  AK: { name: 'Alaska', capital: 'Juneau', region: 'West' },
  AZ: { name: 'Arizona', capital: 'Phoenix', region: 'West' },
  AR: { name: 'Arkansas', capital: 'Little Rock', region: 'South' },
  CA: { name: 'California', capital: 'Sacramento', region: 'West' },
  CO: { name: 'Colorado', capital: 'Denver', region: 'West' },
  CT: { name: 'Connecticut', capital: 'Hartford', region: 'Northeast' },
  DE: { name: 'Delaware', capital: 'Dover', region: 'Northeast' },
  DC: { name: 'District of Columbia', capital: 'Washington', region: 'Northeast' },
  FL: { name: 'Florida', capital: 'Tallahassee', region: 'South' },
  GA: { name: 'Georgia', capital: 'Atlanta', region: 'South' },
  HI: { name: 'Hawaii', capital: 'Honolulu', region: 'West' },
  ID: { name: 'Idaho', capital: 'Boise', region: 'West' },
  IL: { name: 'Illinois', capital: 'Springfield', region: 'Midwest' },
  IN: { name: 'Indiana', capital: 'Indianapolis', region: 'Midwest' },
  IA: { name: 'Iowa', capital: 'Des Moines', region: 'Midwest' },
  KS: { name: 'Kansas', capital: 'Topeka', region: 'Midwest' },
  KY: { name: 'Kentucky', capital: 'Frankfort', region: 'South' },
  LA: { name: 'Louisiana', capital: 'Baton Rouge', region: 'South' },
  ME: { name: 'Maine', capital: 'Augusta', region: 'Northeast' },
  MD: { name: 'Maryland', capital: 'Annapolis', region: 'Northeast' },
  MA: { name: 'Massachusetts', capital: 'Boston', region: 'Northeast' },
  MI: { name: 'Michigan', capital: 'Lansing', region: 'Midwest' },
  MN: { name: 'Minnesota', capital: 'St. Paul', region: 'Midwest' },
  MS: { name: 'Mississippi', capital: 'Jackson', region: 'South' },
  MO: { name: 'Missouri', capital: 'Jefferson City', region: 'Midwest' },
  MT: { name: 'Montana', capital: 'Helena', region: 'West' },
  NE: { name: 'Nebraska', capital: 'Lincoln', region: 'Midwest' },
  NV: { name: 'Nevada', capital: 'Carson City', region: 'West' },
  NH: { name: 'New Hampshire', capital: 'Concord', region: 'Northeast' },
  NJ: { name: 'New Jersey', capital: 'Trenton', region: 'Northeast' },
  NM: { name: 'New Mexico', capital: 'Santa Fe', region: 'West' },
  NY: { name: 'New York', capital: 'Albany', region: 'Northeast' },
  NC: { name: 'North Carolina', capital: 'Raleigh', region: 'South' },
  ND: { name: 'North Dakota', capital: 'Bismarck', region: 'Midwest' },
  OH: { name: 'Ohio', capital: 'Columbus', region: 'Midwest' },
  OK: { name: 'Oklahoma', capital: 'Oklahoma City', region: 'South' },
  OR: { name: 'Oregon', capital: 'Salem', region: 'West' },
  PA: { name: 'Pennsylvania', capital: 'Harrisburg', region: 'Northeast' },
  RI: { name: 'Rhode Island', capital: 'Providence', region: 'Northeast' },
  SC: { name: 'South Carolina', capital: 'Columbia', region: 'South' },
  SD: { name: 'South Dakota', capital: 'Pierre', region: 'Midwest' },
  TN: { name: 'Tennessee', capital: 'Nashville', region: 'South' },
  TX: { name: 'Texas', capital: 'Austin', region: 'South' },
  UT: { name: 'Utah', capital: 'Salt Lake City', region: 'West' },
  VT: { name: 'Vermont', capital: 'Montpelier', region: 'Northeast' },
  VA: { name: 'Virginia', capital: 'Richmond', region: 'South' },
  WA: { name: 'Washington', capital: 'Olympia', region: 'West' },
  WV: { name: 'West Virginia', capital: 'Charleston', region: 'South' },
  WI: { name: 'Wisconsin', capital: 'Madison', region: 'Midwest' },
  WY: { name: 'Wyoming', capital: 'Cheyenne', region: 'West' }
};

// FIPS Code mapping to 2-letter Postal State Code
const FIPS_TO_STATE = {
  "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA",
  "08": "CO", "09": "CT", "10": "DE", "11": "DC", "12": "FL",
  "13": "GA", "15": "HI", "16": "ID", "17": "IL", "18": "IN",
  "19": "IA", "20": "KS", "21": "KY", "22": "LA", "23": "ME",
  "24": "MD", "25": "MA", "26": "MI", "27": "MN", "28": "MS",
  "29": "MO", "30": "MT", "31": "NE", "32": "NV", "33": "NH",
  "34": "NJ", "35": "NM", "36": "NY", "37": "NC", "38": "ND",
  "39": "OH", "40": "OK", "41": "OR", "42": "PA", "44": "RI",
  "45": "SC", "46": "SD", "47": "TN", "48": "TX", "49": "UT",
  "50": "VT", "51": "VA", "53": "WA", "54": "WV", "55": "WI",
  "56": "WY"
};

// Curated highlights & popular majors enrichment for flagship institutions
const CURATED_HIGHLIGHTS = {
  'Stanford University': { majors: ['Computer Science', 'Engineering', 'Economics', 'Human Biology'], description: 'Premier global research university in Silicon Valley known for innovation and entrepreneurship.' },
  'California Institute of Technology': { majors: ['Physics', 'Computer Science', 'Mechanical Engineering', 'Bioengineering'], description: 'World leader in science and engineering education with an ultra-low student-to-faculty ratio.' },
  'University of California-Berkeley': { majors: ['Computer Science', 'Economics', 'Cell Biology', 'Data Science'], description: 'Flagship UC research university recognized globally as a top public institution.' },
  'University of California-Los Angeles': { majors: ['Political Science', 'Psychology', 'Economics', 'Sociology'], description: 'Highly selective public flagship offering elite academics, medical research, and athletics.' },
  'University of Southern California': { majors: ['Business Administration', 'Cinematic Arts', 'Communication', 'Engineering'], description: 'Private research university famed for film, business, engineering, and global alumni reach.' },
  'Columbia University in the City of New York': { majors: ['Computer Science', 'Economics', 'Political Science', 'History'], description: 'Historic Ivy League institution in Manhattan known for its Core Curriculum.' },
  'Cornell University': { majors: ['Engineering', 'Computer Science', 'Hotel Administration', 'Agriculture'], description: 'Ivy League research university renowned for engineering, architecture, and life sciences.' },
  'New York University': { majors: ['Stern Business', 'Tisch Film & TV', 'Drama', 'Economics'], description: 'Global urban research institution centered in Greenwich Village.' },
  'Massachusetts Institute of Technology': { majors: ['Computer Science', 'Mechanical Engineering', 'Mathematics', 'Physics'], description: 'Global leader in STEM research, artificial intelligence, robotics, and innovation.' },
  'Harvard University': { majors: ['Economics', 'Computer Science', 'Government', 'Applied Mathematics'], description: 'America’s oldest higher education institution, renowned across every academic discipline.' },
  'Princeton University': { majors: ['Public Policy', 'Computer Science', 'Economics', 'Mechanical Engineering'], description: 'Ivy League institution in New Jersey famed for undergraduate focus and research.' },
  'Rutgers University-New Brunswick': { majors: ['Pharmacy', 'Computer Science', 'Biological Sciences', 'Business'], description: 'Flagship public research university of New Jersey and Big Ten academic powerhouse.' },
  'University of Texas at Austin': { majors: ['Engineering', 'McCombs Business', 'Computer Science', 'Communications'], description: 'Flagship Texas public research university with top-ranked business and STEM programs.' },
  'University of Michigan-Ann Arbor': { majors: ['Business', 'Engineering', 'Economics', 'Information Science'], description: 'Premier public research university with renowned programs across engineering, medicine, and arts.' }
};

// Helper to map College Scorecard ownership code to readable text
const mapOwnershipType = (ownershipCode) => {
  if (ownershipCode === 1) return 'Public';
  if (ownershipCode === 2) return 'Private';
  if (ownershipCode === 3) return 'Private For-Profit';
  return 'Public';
};

// Helper to map NCES locale code to Urban / Suburban / Rural
const mapLocaleSetting = (localeCode) => {
  if (!localeCode) return 'Suburban';
  if (localeCode >= 11 && localeCode <= 13) return 'Urban';
  if (localeCode >= 21 && localeCode <= 23) return 'Suburban';
  return 'Rural';
};

// Normalize website URLs safely
const normalizeUrl = (rawUrl, schoolName) => {
  if (!rawUrl || rawUrl === 'NOT AVAILABLE') {
    return `https://www.google.com/search?q=${encodeURIComponent(schoolName)}`;
  }
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
};

// Transform a U.S. Dept. of Education College Scorecard record into our app's normalized schema
const transformScorecardRecord = (item, idx) => {
  const name = item['school.name'] || 'Unknown Institution';
  const stateCode = item['school.state'] || 'US';
  const city = item['school.city'] || 'Unknown City';
  const type = mapOwnershipType(item['school.ownership']);
  const setting = mapLocaleSetting(item['school.locale']);
  const rawAdmit = item['latest.admissions.admission_rate.overall'];
  const acceptanceRate = rawAdmit !== null && rawAdmit !== undefined ? Number((rawAdmit * 100).toFixed(1)) : null;
  const tuitionIn = item['latest.cost.tuition.in_state'] ?? item['latest.cost.tuition.out_of_state'] ?? null;
  const tuitionOut = item['latest.cost.tuition.out_of_state'] ?? tuitionIn;
  const satAvg = item['latest.admissions.sat_scores.average.overall'];
  const rawGrad = item['latest.completion.rate_suppressed.overall'];
  const graduationRate = rawGrad !== null && rawGrad !== undefined ? Math.round(rawGrad * 100) : null;
  const size = item['latest.student.size'] || null;
  const predominant = item['school.degrees_awarded.predominant'];
  const levelLabel = predominant === 3 ? "4-Year Bachelor's+" : predominant === 2 ? "2-Year Associate's" : 'Certificate / Technical';

  const curated = CURATED_HIGHLIGHTS[name];
  const defaultMajors = predominant === 3
    ? ['Business & Management', 'Biology & Health', 'Computer Science', 'Psychology']
    : ['Liberal Arts & Sciences', 'Nursing & Allied Health', 'Information Technology', 'Business'];

  return {
    id: `sc-${item.id}`,
    name,
    city,
    stateCode,
    type,
    rank: idx + 1,
    acceptanceRate,
    tuitionIn,
    tuitionOut,
    sat: satAvg ? `Avg ${Math.round(satAvg)}` : 'Test Optional / N/A',
    graduationRate,
    size,
    setting,
    levelLabel,
    majors: curated?.majors || defaultMajors,
    url: normalizeUrl(item['school.school_url'], name),
    description: curated?.description || `${name} is an accredited ${type.toLowerCase()} ${levelLabel.toLowerCase()} institution located in ${city}, ${STATE_INFO[stateCode]?.name || stateCode}.`,
    source: 'U.S. Dept. of Education'
  };
};

// Transform an OpenDataSoft HIFLD US Colleges record (fallback when Scorecard rate-limits)
const transformHifldRecord = (rec, idx) => {
  const name = rec.name || 'Unknown Institution';
  const stateCode = rec.state || 'US';
  const city = rec.city ? rec.city.toLowerCase().replace(/\b\w/g, l => l.toUpperCase()) : 'Unknown City';
  const isPublic = (rec.naics_desc || '').toLowerCase().includes('public') || name.toLowerCase().includes('state') || name.toLowerCase().includes('community college') || name.toLowerCase().startsWith('university of ');
  const type = isPublic ? 'Public' : 'Private';
  const size = rec.tot_enroll && rec.tot_enroll > 0 ? rec.tot_enroll : null;
  const curated = CURATED_HIGHLIGHTS[name];

  return {
    id: `hifld-${rec.ipedsid || idx}-${stateCode}`,
    name,
    city,
    stateCode,
    type,
    rank: idx + 1,
    acceptanceRate: null,
    tuitionIn: null,
    tuitionOut: null,
    sat: 'See Institution Site',
    graduationRate: null,
    size,
    setting: 'Suburban',
    levelLabel: rec.naics_desc || 'Higher Education Institution',
    majors: curated?.majors || ['Arts & Sciences', 'Business', 'Health Professions', 'STEM'],
    url: normalizeUrl(rec.website, name),
    description: curated?.description || `${name} is an accredited institution in ${city}, ${STATE_INFO[stateCode]?.name || stateCode} (${rec.naics_desc || 'Higher Education'}).`,
    source: 'HIFLD National Dataset'
  };
};

export default function App() {
  const [selectedState, setSelectedState] = useState('CA');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [maxTuition, setMaxTuition] = useState(75000);
  const [maxAcceptance, setMaxAcceptance] = useState(100);
  const [selectedSetting, setSelectedSetting] = useState('All');
  const [degreeFilter, setDegreeFilter] = useState('all'); // 'all' | '4yr' | '2yr'
  const [sortBy, setSortBy] = useState('size');
  const [favorites, setFavorites] = useState([]);
  const [savedCollegeObjects, setSavedCollegeObjects] = useState({});
  const [compareList, setCompareList] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [selectedCollegeModal, setSelectedCollegeModal] = useState(null);
  const [activeTab, setActiveTab] = useState('map');
  const [hoveredState, setHoveredState] = useState(null);
  const [notificationMsg, setNotificationMsg] = useState(null);

  // Live API Data State
  const [colleges, setColleges] = useState([]);
  const [totalAvailable, setTotalAvailable] = useState(0);
  const [page, setPage] = useState(0);
  const [isLoadingColleges, setIsLoadingColleges] = useState(false);
  const [dataSourceLabel, setDataSourceLabel] = useState('U.S. Dept. of Education');
  const [apiKey, setApiKey] = useState('DEMO_KEY');
  const [showApiModal, setShowApiModal] = useState(false);
  const [tempApiKey, setTempApiKey] = useState('');

  // In-memory cache so revisiting states/searches is instantaneous
  const [queryCache, setQueryCache] = useState({});

  // Dynamic D3 Map State
  const [mapFeatures, setMapFeatures] = useState([]);
  const [isMapLoading, setIsMapLoading] = useState(true);

  const showNotification = (msg) => {
    setNotificationMsg(msg);
    setTimeout(() => {
      setNotificationMsg(null);
    }, 3500);
  };

  // Debounce search input so we don't fire API calls on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
      setPage(0);
    }, 450);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Reset pagination when state or degree level changes
  useEffect(() => {
    setPage(0);
  }, [selectedState, degreeFilter]);

  // Fetch live colleges from U.S. Dept. of Education College Scorecard API with automatic HIFLD fallback
  const fetchCollegesData = useCallback(async (targetPage = 0, append = false) => {
    const cacheKey = `${selectedState}|${debouncedSearch}|${degreeFilter}|${targetPage}|${apiKey}`;

    if (queryCache[cacheKey]) {
      const cached = queryCache[cacheKey];
      setColleges(prev => append ? [...prev, ...cached.items] : cached.items);
      setTotalAvailable(cached.total);
      setDataSourceLabel(cached.source);
      return;
    }

    setIsLoadingColleges(true);

    const fields = [
      'id',
      'school.name',
      'school.city',
      'school.state',
      'school.school_url',
      'school.ownership',
      'school.locale',
      'school.degrees_awarded.predominant',
      'latest.admissions.admission_rate.overall',
      'latest.admissions.sat_scores.average.overall',
      'latest.cost.tuition.in_state',
      'latest.cost.tuition.out_of_state',
      'latest.completion.rate_suppressed.overall',
      'latest.student.size'
    ].join(',');

    const params = new URLSearchParams({
      api_key: apiKey || 'DEMO_KEY',
      fields,
      per_page: '100',
      page: String(targetPage),
      sort: 'latest.student.size:desc',
      'school.operating': '1'
    });

    if (degreeFilter === '4yr') {
      params.append('school.degrees_awarded.predominant', '3');
    } else if (degreeFilter === '2yr') {
      params.append('school.degrees_awarded.predominant', '2');
    } else {
      params.append('school.degrees_awarded.predominant', '2,3');
    }

    if (selectedState !== 'ALL' && !debouncedSearch) {
      params.append('school.state', selectedState);
    } else if (selectedState !== 'ALL' && debouncedSearch) {
      params.append('school.state', selectedState);
      params.append('school.name', debouncedSearch);
    } else if (debouncedSearch) {
      params.append('school.name', debouncedSearch);
    }

    try {
      const res = await fetch(`https://api.data.gov/ed/collegescorecard/v1/schools?${params.toString()}`);
      if (!res.ok) {
        throw new Error(`Scorecard API status ${res.status}`);
      }
      const data = await res.json();
      const offset = targetPage * 100;
      const mapped = (data.results || []).map((item, i) => transformScorecardRecord(item, offset + i));
      const total = data.metadata?.total ?? mapped.length;

      setQueryCache(prev => ({
        ...prev,
        [cacheKey]: { items: mapped, total, source: 'U.S. Dept. of Education' }
      }));

      setColleges(prev => append ? [...prev, ...mapped] : mapped);
      setTotalAvailable(total);
      setDataSourceLabel('U.S. Dept. of Education');
    } catch (scorecardErr) {
      // Automatic fallback to OpenDataSoft HIFLD 6,500+ US Colleges dataset (no API key required!)
      try {
        const offset = targetPage * 100;
        const whereClauses = [];
        if (selectedState !== 'ALL') {
          whereClauses.push(`state="${selectedState}"`);
        }
        if (debouncedSearch) {
          const safeQ = debouncedSearch.replace(/"/g, '');
          whereClauses.push(`(search(name, "${safeQ}") OR search(city, "${safeQ}"))`);
        }

        const odsParams = new URLSearchParams({
          limit: '100',
          offset: String(offset),
          order_by: 'tot_enroll DESC'
        });
        if (whereClauses.length > 0) {
          odsParams.append('where', whereClauses.join(' AND '));
        }

        const fallbackRes = await fetch(
          `https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/us-colleges-and-universities/records?${odsParams.toString()}`
        );
        if (!fallbackRes.ok) {
          throw new Error(`HIFLD API status ${fallbackRes.status}`);
        }
        const fallbackData = await fallbackRes.json();
        const mapped = (fallbackData.results || []).map((rec, i) => transformHifldRecord(rec, offset + i));
        const total = fallbackData.total_count ?? mapped.length;

        setQueryCache(prev => ({
          ...prev,
          [cacheKey]: { items: mapped, total, source: 'HIFLD National Dataset (6,500+ Schools)' }
        }));

        setColleges(prev => append ? [...prev, ...mapped] : mapped);
        setTotalAvailable(total);
        setDataSourceLabel('HIFLD National Dataset (6,500+ Schools)');
      } catch (fallbackErr) {
        console.error('Both college APIs failed:', scorecardErr, fallbackErr);
        showNotification('Unable to reach live college database. Please try again.');
      }
    } finally {
      setIsLoadingColleges(false);
    }
  }, [selectedState, debouncedSearch, degreeFilter, apiKey, queryCache]);

  // Trigger fetch whenever state, search, or degree level changes
  useEffect(() => {
    fetchCollegesData(0, false);
  }, [selectedState, debouncedSearch, degreeFilter, apiKey]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchCollegesData(nextPage, true);
  };

  // Load D3.js and TopoJSON map dataset
  useEffect(() => {
    let isMounted = true;

    const loadD3AndMapData = async () => {
      try {
        if (!window.d3) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }

        if (!window.topojson) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }

        const response = await fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json');
        const usTopoData = await response.json();

        if (!isMounted) return;

        const d3 = window.d3;
        const topojson = window.topojson;

        const geojsonStates = topojson.feature(usTopoData, usTopoData.objects.states).features;
        const projection = d3.geoAlbersUsa().scale(1050).translate([480, 260]);
        const pathGenerator = d3.geoPath().projection(projection);

        const processedPaths = geojsonStates.map((feature) => {
          const fipsCode = String(feature.id).padStart(2, '0');
          const stateCode = FIPS_TO_STATE[fipsCode];
          const d = pathGenerator(feature);
          const centroid = pathGenerator.centroid(feature);

          return {
            id: feature.id,
            fips: fipsCode,
            code: stateCode,
            d: d,
            centroid: centroid && !isNaN(centroid[0]) ? centroid : null
          };
        }).filter(item => item.code && item.d);

        setMapFeatures(processedPaths);
        setIsMapLoading(false);
      } catch (err) {
        console.error("Error loading map data:", err);
        if (isMounted) setIsMapLoading(false);
      }
    };

    loadD3AndMapData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Client-side refinement & sorting over fetched results
  const filteredColleges = useMemo(() => {
    let dataset = [...colleges];

    if (selectedType !== 'All') {
      dataset = dataset.filter(c => c.type === selectedType);
    }

    if (selectedSetting !== 'All') {
      dataset = dataset.filter(c => c.setting === selectedSetting);
    }

    if (maxTuition < 75000) {
      dataset = dataset.filter(c => c.tuitionIn === null || c.tuitionIn <= maxTuition);
    }

    if (maxAcceptance < 100) {
      dataset = dataset.filter(c => c.acceptanceRate !== null && c.acceptanceRate <= maxAcceptance);
    }

    return dataset.sort((a, b) => {
      if (sortBy === 'size') return (b.size || 0) - (a.size || 0);
      if (sortBy === 'acceptance') {
        const aVal = a.acceptanceRate ?? 999;
        const bVal = b.acceptanceRate ?? 999;
        return aVal - bVal;
      }
      if (sortBy === 'tuition') {
        const aVal = a.tuitionIn ?? 999999;
        const bVal = b.tuitionIn ?? 999999;
        return aVal - bVal;
      }
      if (sortBy === 'gradRate') {
        const aVal = a.graduationRate ?? -1;
        const bVal = b.graduationRate ?? -1;
        return bVal - aVal;
      }
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [colleges, selectedType, selectedSetting, maxTuition, maxAcceptance, sortBy]);

  const toggleFavorite = (college) => {
    setFavorites(prev => {
      const exists = prev.includes(college.id);
      if (exists) {
        return prev.filter(id => id !== college.id);
      } else {
        setSavedCollegeObjects(obj => ({ ...obj, [college.id]: college }));
        return [...prev, college.id];
      }
    });
  };

  const toggleCompare = (college) => {
    setCompareList(prev => {
      const exists = prev.find(item => item.id === college.id);
      if (exists) {
        return prev.filter(item => item.id !== college.id);
      } else {
        if (prev.length >= 3) {
          showNotification('You can compare up to 3 colleges at a time.');
          return prev;
        }
        return [...prev, college];
      }
    });
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedType('All');
    setSelectedSetting('All');
    setDegreeFilter('all');
    setMaxTuition(75000);
    setMaxAcceptance(100);
    setSortBy('size');
  };

  const formatCurrency = (val) => {
    if (val === null || val === undefined) return 'N/A';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  const savedCollegesList = useMemo(() => {
    return favorites.map(id => savedCollegeObjects[id]).filter(Boolean);
  }, [favorites, savedCollegeObjects]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Inline Notification Banner */}
      {notificationMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-indigo-600 text-white px-4 py-3 rounded-xl shadow-2xl border border-indigo-400 text-xs sm:text-sm font-medium flex items-center gap-2 animate-bounce">
          <Info className="w-4 h-4" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Header Bar */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-30 px-4 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                U.S. College Navigator
              </h1>
              <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-700/50 px-2 py-0.5 rounded-full">
                <Database className="w-2.5 h-2.5" /> 6,000+ Live U.S. Colleges
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Powered by {dataSourceLabel}
            </p>
          </div>
        </div>

        {/* Global Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('map')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-1.5 ${
              activeTab === 'map' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">Interactive</span> Map
          </button>
          
          <button
            onClick={() => setActiveTab('list')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-1.5 ${
              activeTab === 'list' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <School className="w-4 h-4" />
            Directory ({totalAvailable.toLocaleString()})
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-1.5 relative ${
              activeTab === 'favorites' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Heart className="w-4 h-4 text-pink-400 fill-pink-400/30" />
            Saved ({favorites.length})
          </button>

          <button
            onClick={() => {
              setTempApiKey(apiKey === 'DEMO_KEY' ? '' : apiKey);
              setShowApiModal(true);
            }}
            title="Configure data.gov API Key"
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition flex items-center gap-1 border border-slate-700"
          >
            <KeyRound className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">API Key</span>
          </button>

          {compareList.length > 0 && (
            <button
              onClick={() => setIsCompareOpen(true)}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-1.5 shadow-lg shadow-emerald-600/30 animate-pulse"
            >
              <BarChart3 className="w-4 h-4" />
              Compare ({compareList.length})
            </button>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col gap-6">

        {/* Search & Comprehensive Filters Panel */}
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-2xl p-4 md:p-5 shadow-xl backdrop-blur flex flex-col gap-4">
          
          {/* Top Row: Search & State Selection */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-center">
            
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search any U.S. college or university..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Controls: State Selector & Sort */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              
              {/* State Selector with ALL STATES Option */}
              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs sm:text-sm">
                <Globe className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-400 hidden sm:inline">State:</span>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
                >
                  {Object.keys(STATE_INFO).map(st => (
                    <option key={st} value={st} className="bg-slate-900 text-white">
                      {st === 'ALL' ? '🌐 All States (Nationwide)' : `${STATE_INFO[st].name} (${st})`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs sm:text-sm">
                <ArrowUpDown className="w-4 h-4 text-emerald-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-white focus:outline-none cursor-pointer"
                >
                  <option value="size" className="bg-slate-900 text-white">Sort: Largest Enrollment</option>
                  <option value="acceptance" className="bg-slate-900 text-white">Sort: Most Selective (Lowest Admit)</option>
                  <option value="tuition" className="bg-slate-900 text-white">Sort: Tuition (Low to High)</option>
                  <option value="gradRate" className="bg-slate-900 text-white">Sort: Graduation Rate</option>
                  <option value="name" className="bg-slate-900 text-white">Sort: Alphabetical (A-Z)</option>
                </select>
              </div>

            </div>
          </div>

          {/* Secondary Filtering Controls Bar */}
          <div className="pt-3 border-t border-slate-700/50 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-1 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" /> Filter Criteria:
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Degree Level Filter */}
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-700/80 px-3 py-1 rounded-lg">
                <span className="text-slate-400">Level:</span>
                <select
                  value={degreeFilter}
                  onChange={(e) => setDegreeFilter(e.target.value)}
                  className="bg-transparent text-white focus:outline-none cursor-pointer font-medium"
                >
                  <option value="all" className="bg-slate-900">All (2-Yr & 4-Yr)</option>
                  <option value="4yr" className="bg-slate-900">4-Year Universities</option>
                  <option value="2yr" className="bg-slate-900">2-Year Community Colleges</option>
                </select>
              </div>

              {/* Type Filter */}
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-700/80 px-3 py-1 rounded-lg">
                <span className="text-slate-400">Sector:</span>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-transparent text-white focus:outline-none cursor-pointer font-medium"
                >
                  <option value="All" className="bg-slate-900">All Sectors</option>
                  <option value="Public" className="bg-slate-900">Public</option>
                  <option value="Private" className="bg-slate-900">Private Nonprofit</option>
                  <option value="Private For-Profit" className="bg-slate-900">Private For-Profit</option>
                </select>
              </div>

              {/* Campus Setting Filter */}
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-700/80 px-3 py-1 rounded-lg">
                <span className="text-slate-400">Setting:</span>
                <select
                  value={selectedSetting}
                  onChange={(e) => setSelectedSetting(e.target.value)}
                  className="bg-transparent text-white focus:outline-none cursor-pointer font-medium"
                >
                  <option value="All" className="bg-slate-900">All Settings</option>
                  <option value="Urban" className="bg-slate-900">Urban</option>
                  <option value="Suburban" className="bg-slate-900">Suburban</option>
                  <option value="Rural" className="bg-slate-900">Rural</option>
                </select>
              </div>

              {/* Max Acceptance Rate Slider */}
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-700/80 px-3 py-1 rounded-lg">
                <span className="text-slate-400">Max Admit:</span>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={maxAcceptance}
                  onChange={(e) => setMaxAcceptance(Number(e.target.value))}
                  className="w-16 accent-indigo-500 cursor-pointer"
                />
                <span className="text-indigo-300 font-semibold w-9">{maxAcceptance}%</span>
              </div>

              {/* Max Tuition Slider */}
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-700/80 px-3 py-1 rounded-lg">
                <span className="text-slate-400">Max Tuition:</span>
                <input
                  type="range"
                  min="5000"
                  max="75000"
                  step="5000"
                  value={maxTuition}
                  onChange={(e) => setMaxTuition(Number(e.target.value))}
                  className="w-16 accent-emerald-500 cursor-pointer"
                />
                <span className="text-emerald-300 font-semibold w-14">${(maxTuition / 1000).toFixed(0)}k/yr</span>
              </div>

              {/* Reset Filters Button */}
              <button
                onClick={resetFilters}
                className="text-slate-400 hover:text-indigo-300 underline font-medium transition"
              >
                Reset
              </button>
            </div>
          </div>

        </div>

        {/* VIEW TAB 1: INTERACTIVE MAP & STATE COLLEGES */}
        {activeTab === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Interactive D3 TopoJSON US Map Container */}
            <div className="lg:col-span-6 bg-slate-800/50 border border-slate-700/60 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <h2 className="font-semibold text-slate-100 text-sm sm:text-base">Interactive U.S. Map</h2>
                </div>
                <button
                  onClick={() => setSelectedState('ALL')}
                  className={`text-xs px-2.5 py-1 rounded-full border transition flex items-center gap-1 ${
                    selectedState === 'ALL'
                      ? 'bg-indigo-600 text-white border-indigo-400 font-bold'
                      : 'bg-indigo-950/60 text-indigo-300 border-indigo-500/30 hover:bg-indigo-900'
                  }`}
                >
                  <Globe className="w-3 h-3" /> Show All States
                </button>
              </div>

              {/* Vector Map Canvas */}
              <div className="w-full relative aspect-[16/10] bg-slate-950/80 rounded-xl border border-slate-800 p-2 overflow-hidden flex items-center justify-center">
                
                {isMapLoading ? (
                  <div className="flex flex-col items-center justify-center gap-2 text-indigo-400 py-16">
                    <Loader2 className="w-8 h-8 animate-spin" />
                    <span className="text-xs font-medium text-slate-400">Rendering D3 TopoJSON Projections...</span>
                  </div>
                ) : (
                  <svg viewBox="0 0 960 520" className="w-full h-full drop-shadow-md">
                    {mapFeatures.map((item) => {
                      const isSelected = selectedState === item.code;
                      const isHovered = hoveredState === item.code;
                      return (
                        <g 
                          key={item.fips} 
                          className="cursor-pointer group" 
                          onClick={() => setSelectedState(item.code)}
                          onMouseEnter={() => setHoveredState(item.code)}
                          onMouseLeave={() => setHoveredState(null)}
                        >
                          <path
                            d={item.d}
                            className={`transition-all duration-200 stroke-slate-950 stroke-[1] ${
                              isSelected
                                ? 'fill-indigo-500 stroke-indigo-200 stroke-[1.8] filter drop-shadow-[0_0_12px_rgba(99,102,241,0.9)]'
                                : isHovered
                                ? 'fill-indigo-400/90 stroke-indigo-100 stroke-[1.5] filter drop-shadow-[0_0_8px_rgba(129,140,248,0.7)]'
                                : 'fill-slate-700/85 hover:fill-indigo-400/80'
                            }`}
                          />
                        </g>
                      );
                    })}

                    {/* D3 Centroid State Abbreviation Labels */}
                    {mapFeatures.map((item) => {
                      if (!item.centroid) return null;
                      const isSelected = selectedState === item.code;
                      const isHovered = hoveredState === item.code;
                      return (
                        <text
                          key={`label-${item.fips}`}
                          x={item.centroid[0]}
                          y={item.centroid[1]}
                          className={`text-[8px] font-black pointer-events-none transition-all duration-200 text-center ${
                            isSelected 
                              ? 'fill-white text-[10px] font-extrabold' 
                              : isHovered 
                              ? 'fill-white text-[9px]' 
                              : 'fill-slate-300/80'
                          }`}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          {item.code}
                        </text>
                      );
                    })}
                  </svg>
                )}

                {/* State Label Indicator Pill */}
                <div className="absolute bottom-3 left-3 bg-slate-900/90 border border-slate-700 backdrop-blur px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-lg z-20">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-medium text-slate-300">
                    Selected: <strong className="text-white font-semibold">
                      {selectedState === 'ALL' ? 'All States (Nationwide)' : `${STATE_INFO[hoveredState || selectedState]?.name} (${hoveredState || selectedState})`}
                    </strong>
                  </span>
                </div>
              </div>

              {/* Quick Jump State Grid */}
              <div className="w-full mt-4">
                <p className="text-xs text-slate-400 mb-2 font-medium">Quick Select State:</p>
                <div className="flex flex-wrap gap-1 max-h-28 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-700">
                  <button
                    onClick={() => setSelectedState('ALL')}
                    className={`text-[11px] font-semibold px-2 py-1 rounded transition ${
                      selectedState === 'ALL' 
                        ? 'bg-indigo-600 text-white font-bold' 
                        : 'bg-slate-900 text-indigo-300 hover:bg-slate-700'
                    }`}
                  >
                    🌐 ALL
                  </button>
                  {Object.keys(STATE_INFO).filter(st => st !== 'ALL').map(st => (
                    <button
                      key={st}
                      onClick={() => setSelectedState(st)}
                      className={`text-[11px] font-semibold px-2 py-1 rounded transition ${
                        selectedState === st 
                          ? 'bg-indigo-600 text-white font-bold' 
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-700 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Colleges List in Selected State */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex items-center justify-between bg-slate-800/80 border border-slate-700/60 p-4 rounded-2xl">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-400" />
                    {selectedState === 'ALL' ? 'U.S. Colleges & Universities' : `Colleges in ${STATE_INFO[selectedState]?.name}`}
                  </h2>
                  <p className="text-xs text-slate-400">
                    Showing {filteredColleges.length} of {totalAvailable.toLocaleString()} accredited institutions
                  </p>
                </div>
                <span className="text-xs bg-slate-900 text-indigo-300 px-3 py-1.5 rounded-full border border-slate-700 font-medium">
                  {totalAvailable.toLocaleString()} Total
                </span>
              </div>

              {/* College Cards List */}
              <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-700">
                {isLoadingColleges && colleges.length === 0 ? (
                  <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-12 text-center text-indigo-400 flex flex-col items-center gap-3">
                    <Loader2 className="w-8 h-8 animate-spin" />
                    <p className="text-xs text-slate-300 font-medium">Fetching real colleges from federal dataset...</p>
                  </div>
                ) : (
                  <>
                    {filteredColleges.map((college) => (
                      <CollegeCard
                        key={college.id}
                        college={college}
                        isFavorite={favorites.includes(college.id)}
                        isCompared={compareList.some(c => c.id === college.id)}
                        onToggleFav={() => toggleFavorite(college)}
                        onToggleCompare={() => toggleCompare(college)}
                        onSelectModal={() => setSelectedCollegeModal(college)}
                        formatCurrency={formatCurrency}
                      />
                    ))}

                    {colleges.length < totalAvailable && (
                      <button
                        onClick={handleLoadMore}
                        disabled={isLoadingColleges}
                        className="w-full py-3 bg-indigo-600/20 hover:bg-indigo-600/40 border border-indigo-500/40 text-indigo-200 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-2"
                      >
                        {isLoadingColleges ? (
                          <><Loader2 className="w-4 h-4 animate-spin" /> Loading more institutions...</>
                        ) : (
                          <><RefreshCw className="w-3.5 h-3.5" /> Load More ({totalAvailable - colleges.length} remaining)</>
                        )}
                      </button>
                    )}

                    {!isLoadingColleges && filteredColleges.length === 0 && (
                      <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-8 text-center text-slate-400">
                        <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No colleges matched your filter criteria.</p>
                        <button 
                          onClick={resetFilters} 
                          className="mt-3 text-xs text-indigo-400 underline font-medium hover:text-indigo-300"
                        >
                          Reset Filters
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

          </div>
        )}

        {/* VIEW TAB 2: ALL COLLEGES DIRECTORY */}
        {activeTab === 'list' && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between bg-slate-800/80 border border-slate-700/60 p-4 rounded-2xl">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <School className="w-5 h-5 text-indigo-400" />
                  National College Directory {selectedState !== 'ALL' ? `— ${STATE_INFO[selectedState]?.name}` : ''}
                </h2>
                <p className="text-xs text-slate-400">
                  Displaying {filteredColleges.length} of {totalAvailable.toLocaleString()} institutions
                </p>
              </div>
              <span className="text-xs bg-slate-900 text-indigo-300 px-3 py-1.5 rounded-full border border-slate-700 font-medium">
                {totalAvailable.toLocaleString()} Total
              </span>
            </div>

            {isLoadingColleges && colleges.length === 0 ? (
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-16 text-center text-indigo-400 flex flex-col items-center gap-3">
                <Loader2 className="w-10 h-10 animate-spin" />
                <p className="text-sm text-slate-300 font-medium">Loading institutions...</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredColleges.map((college) => (
                    <CollegeCard
                      key={college.id}
                      college={college}
                      isFavorite={favorites.includes(college.id)}
                      isCompared={compareList.some(c => c.id === college.id)}
                      onToggleFav={() => toggleFavorite(college)}
                      onToggleCompare={() => toggleCompare(college)}
                      onSelectModal={() => setSelectedCollegeModal(college)}
                      formatCurrency={formatCurrency}
                    />
                  ))}
                </div>

                {colleges.length < totalAvailable && (
                  <div className="flex justify-center mt-2">
                    <button
                      onClick={handleLoadMore}
                      disabled={isLoadingColleges}
                      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition flex items-center gap-2 shadow-lg"
                    >
                      {isLoadingColleges ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Loading...</>
                      ) : (
                        <><RefreshCw className="w-4 h-4" /> Load Next 100 Colleges ({totalAvailable - colleges.length} remaining)</>
                      )}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* VIEW TAB 3: FAVORITES WISHLIST */}
        {activeTab === 'favorites' && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between bg-slate-800/80 border border-slate-700/60 p-4 rounded-2xl">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Bookmark className="w-5 h-5 text-pink-400" />
                  Your Saved Colleges
                </h2>
                <p className="text-xs text-slate-400">Keep track of your top target and safety schools</p>
              </div>
              <span className="text-xs bg-slate-900 text-pink-300 px-3 py-1.5 rounded-full border border-slate-700 font-medium">
                {savedCollegesList.length} Saved
              </span>
            </div>

            {savedCollegesList.length === 0 ? (
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-12 text-center text-slate-400">
                <Heart className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                <h3 className="text-slate-200 font-semibold mb-1">No colleges saved yet</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4">
                  Click the heart icon on any college card to bookmark schools you are interested in.
                </p>
                <button
                  onClick={() => setActiveTab('map')}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg transition"
                >
                  Explore Map
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedCollegesList.map((college) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    isFavorite={true}
                    isCompared={compareList.some(c => c.id === college.id)}
                    onToggleFav={() => toggleFavorite(college)}
                    onToggleCompare={() => toggleCompare(college)}
                    onSelectModal={() => setSelectedCollegeModal(college)}
                    formatCurrency={formatCurrency}
                  />
                ))}
              </div>
            )}
          </div>
        )}

      </main>

      {/* OPTIONAL API KEY CONFIGURATION MODAL */}
      {showApiModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full shadow-2xl p-6 relative flex flex-col gap-4">
            <button
              onClick={() => setShowApiModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 rounded-full p-1.5"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">College Scorecard API Key</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              This app automatically queries the <strong>U.S. Department of Education College Scorecard API</strong> and falls back to the <strong>HIFLD 6,500+ U.S. Colleges dataset</strong> if rate-limited. You can optionally enter a free <span className="text-indigo-300">api.data.gov</span> key for unlimited federal queries.
            </p>
            <input
              type="text"
              placeholder="Paste api.data.gov key (leave blank for DEMO_KEY)"
              value={tempApiKey}
              onChange={(e) => setTempApiKey(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowApiModal(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setApiKey(tempApiKey.trim() || 'DEMO_KEY');
                  setQueryCache({});
                  setShowApiModal(false);
                  showNotification('API configuration updated!');
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold"
              >
                Save Key
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETAILED COLLEGE MODAL */}
      {selectedCollegeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative flex flex-col gap-5">
            
            <button
              onClick={() => setSelectedCollegeModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 rounded-full p-2"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider bg-indigo-950 border border-indigo-800 px-2.5 py-0.5 rounded-full">
                  #{selectedCollegeModal.rank} by Size
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  selectedCollegeModal.type === 'Public' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-purple-950 text-purple-300 border border-purple-800'
                }`}>
                  {selectedCollegeModal.type}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {selectedCollegeModal.levelLabel}
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-white">{selectedCollegeModal.name}</h2>
              <p className="text-sm text-slate-400 flex items-center gap-1 mt-1">
                <MapPin className="w-4 h-4 text-indigo-400" />
                {selectedCollegeModal.city}, {STATE_INFO[selectedCollegeModal.stateCode]?.name || selectedCollegeModal.stateCode} • {selectedCollegeModal.setting} Campus
              </p>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-800/80 border border-slate-700/60 p-3 rounded-xl text-center">
                <Percent className="w-4 h-4 text-indigo-400 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block">Acceptance Rate</span>
                <span className="text-lg font-bold text-white">
                  {selectedCollegeModal.acceptanceRate !== null ? `${selectedCollegeModal.acceptanceRate}%` : 'Open / N/A'}
                </span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700/60 p-3 rounded-xl text-center">
                <DollarSign className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block">In-State Tuition</span>
                <span className="text-lg font-bold text-emerald-300">{formatCurrency(selectedCollegeModal.tuitionIn)}</span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700/60 p-3 rounded-xl text-center">
                <Award className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block">Graduation Rate</span>
                <span className="text-lg font-bold text-white">
                  {selectedCollegeModal.graduationRate !== null ? `${selectedCollegeModal.graduationRate}%` : 'N/A'}
                </span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700/60 p-3 rounded-xl text-center">
                <Users className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block">Student Body</span>
                <span className="text-lg font-bold text-white">
                  {selectedCollegeModal.size ? selectedCollegeModal.size.toLocaleString() : 'N/A'}
                </span>
              </div>
            </div>

            {/* Overview Description */}
            <div className="bg-slate-800/40 border border-slate-800 p-4 rounded-xl">
              <h3 className="text-sm font-semibold text-slate-200 mb-1 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-indigo-400" />
                Institution Overview
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedCollegeModal.description}
              </p>
            </div>

            {/* Additional Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/60">
                <span className="text-slate-400 block mb-1">Standardized Test Score</span>
                <span className="font-semibold text-white text-base">SAT: {selectedCollegeModal.sat}</span>
              </div>
              <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/60">
                <span className="text-slate-400 block mb-1">Out-of-State Tuition</span>
                <span className="font-semibold text-white text-base">
                  {selectedCollegeModal.tuitionOut ? `${formatCurrency(selectedCollegeModal.tuitionOut)} / yr` : 'N/A'}
                </span>
              </div>
            </div>

            {/* Popular Majors Tags */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Key Academic Areas</h3>
              <div className="flex flex-wrap gap-2">
                {selectedCollegeModal.majors?.map((major, idx) => (
                  <span key={idx} className="bg-indigo-950 text-indigo-300 border border-indigo-800/60 text-xs px-3 py-1 rounded-lg">
                    {major}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800 mt-2">
              <button
                onClick={() => toggleFavorite(selectedCollegeModal)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                  favorites.includes(selectedCollegeModal.id)
                    ? 'bg-pink-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Heart className="w-4 h-4" />
                {favorites.includes(selectedCollegeModal.id) ? 'Saved' : 'Save College'}
              </button>

              <a
                href={selectedCollegeModal.url}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/30"
              >
                Visit Official Website <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>
      )}

      {/* COMPARISON MODAL */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative flex flex-col gap-6">
            
            <button
              onClick={() => setIsCompareOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 rounded-full p-2"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
                Side-by-Side College Comparison
              </h2>
              <p className="text-xs text-slate-400">Comparing {compareList.length} selected institutions</p>
            </div>

            {/* Comparison Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {compareList.map((col) => (
                <div key={col.id} className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 flex flex-col gap-3 relative">
                  <button
                    onClick={() => toggleCompare(col)}
                    className="absolute top-3 right-3 text-slate-500 hover:text-red-400"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div>
                    <span className="text-[10px] font-bold text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded">
                      {col.stateCode} • {col.type}
                    </span>
                    <h3 className="font-bold text-slate-100 text-base mt-1">{col.name}</h3>
                    <p className="text-xs text-slate-400">{col.city}</p>
                  </div>

                  <div className="space-y-2 text-xs divide-y divide-slate-700/50 pt-2">
                    <div className="pt-2 flex justify-between">
                      <span className="text-slate-400">Acceptance Rate:</span>
                      <strong className="text-white">
                        {col.acceptanceRate !== null ? `${col.acceptanceRate}%` : 'Open / N/A'}
                      </strong>
                    </div>
                    <div className="pt-2 flex justify-between">
                      <span className="text-slate-400">In-State Tuition:</span>
                      <strong className="text-emerald-300">{formatCurrency(col.tuitionIn)}</strong>
                    </div>
                    <div className="pt-2 flex justify-between">
                      <span className="text-slate-400">Out-of-State:</span>
                      <strong className="text-slate-200">{formatCurrency(col.tuitionOut)}</strong>
                    </div>
                    <div className="pt-2 flex justify-between">
                      <span className="text-slate-400">SAT Score:</span>
                      <strong className="text-slate-200">{col.sat}</strong>
                    </div>
                    <div className="pt-2 flex justify-between">
                      <span className="text-slate-400">Graduation Rate:</span>
                      <strong className="text-slate-200">
                        {col.graduationRate !== null ? `${col.graduationRate}%` : 'N/A'}
                      </strong>
                    </div>
                    <div className="pt-2 flex justify-between">
                      <span className="text-slate-400">Enrollment:</span>
                      <strong className="text-slate-200">
                        {col.size ? col.size.toLocaleString() : 'N/A'}
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setCompareList([])}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl"
              >
                Clear Comparison List
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-4 px-6 text-center text-xs text-slate-500 mt-auto">
        U.S. Higher Education Navigator • Live Data via U.S. Dept. of Education College Scorecard & HIFLD
      </footer>
    </div>
  );
}

// College Card Component
function CollegeCard({ college, isFavorite, isCompared, onToggleFav, onToggleCompare, onSelectModal, formatCurrency }) {
  return (
    <div className="bg-slate-800/60 border border-slate-700/70 hover:border-indigo-500/50 transition-all duration-200 rounded-2xl p-4 flex flex-col justify-between shadow-md hover:shadow-indigo-500/10 group">
      <div>
        {/* Top Badges & Actions */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-extrabold bg-indigo-950 border border-indigo-800/80 text-indigo-300 px-2.5 py-0.5 rounded-full">
              #{college.rank}
            </span>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
              college.type === 'Public' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/60' : 'bg-purple-950 text-purple-300 border border-purple-800/60'
            }`}>
              {college.type}
            </span>
            {college.size && (
              <span className="text-[10px] text-slate-400 bg-slate-900/80 border border-slate-800 px-2 py-0.5 rounded-full">
                {college.size.toLocaleString()} students
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={onToggleCompare}
              title="Compare college"
              className={`p-1.5 rounded-lg text-xs transition ${
                isCompared ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onToggleFav}
              title="Save college"
              className="p-1.5 rounded-lg text-slate-400 hover:text-pink-400 hover:bg-slate-700 transition"
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'text-pink-500 fill-pink-500' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 
          onClick={onSelectModal}
          className="font-bold text-slate-100 text-base group-hover:text-indigo-300 transition cursor-pointer line-clamp-1"
        >
          {college.name}
        </h3>
        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
          <MapPin className="w-3 h-3 text-slate-500" />
          {college.city}, {college.stateCode || ''} • {college.setting}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2 my-3 text-xs">
          <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-2">
            <span className="text-slate-500 block text-[10px]">Acceptance Rate</span>
            <span className="font-bold text-slate-200">
              {college.acceptanceRate !== null ? `${college.acceptanceRate}%` : 'Open / N/A'}
            </span>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-2">
            <span className="text-slate-500 block text-[10px]">In-State Tuition</span>
            <span className="font-bold text-emerald-400">{formatCurrency(college.tuitionIn)}</span>
          </div>
        </div>

        {/* Popular Majors Preview */}
        {college.majors && (
          <div className="flex flex-wrap gap-1 mb-3">
            {college.majors.slice(0, 3).map((m, i) => (
              <span key={i} className="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                {m}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Card Action */}
      <button
        onClick={onSelectModal}
        className="w-full py-2 bg-slate-700/50 hover:bg-indigo-600 text-slate-200 hover:text-white rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1 mt-1"
      >
        View Full Specs <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}