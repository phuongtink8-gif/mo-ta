import React, { useEffect, useRef, useState } from 'react';
import { MapSpot, TabType, FilterCategory, SpotCategory, TravelItinerary } from '../types';
import { MAP_SPOTS, DUONG_HOA_INFO, DUONG_HOA_ITINERARIES } from '../data/duongHoaData';
import { SpotDetailModal } from './map/SpotDetailModal';
import { AdminSpotModal } from './map/AdminSpotModal';
import { ItinerariesDrawer } from './map/ItinerariesDrawer';
import { 
  MapPin, Search, Navigation, Compass, Star, Phone, ChevronRight, 
  Layers, Building2, Landmark, Sparkles, Sprout, Footprints, Utensils, 
  Coffee, Camera, ShieldCheck, Route, ExternalLink, AlertCircle, 
  CheckCircle2, Clock, Crosshair, RefreshCw, X
} from 'lucide-react';
import L from 'leaflet';

interface DigitalMapProps {
  setActiveTab: (tab: TabType) => void;
}

type MapLayerType = 'satellite' | 'topo';

const LOCAL_STORAGE_SPOTS_KEY = 'duong_hoa_map_spots_v3';

// 8 Official filter buttons as required by user prompt
const CATEGORY_FILTERS: { id: FilterCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'TẤT CẢ', icon: '📍' },
  { id: 'culture', label: 'VĂN HÓA', icon: '🏛️' },
  { id: 'festival', label: 'LỄ HỘI', icon: '⛩️' },
  { id: 'tea_area', label: 'VÙNG CHÈ', icon: '🍃' },
  { id: 'sightseeing', label: 'ĐIỂM THAM QUAN', icon: '🏞️' },
  { id: 'experience', label: 'TRẢI NGHIỆM', icon: '🧭' },
  { id: 'cuisine', label: 'ẨM THỰC', icon: '🍲' },
  { id: 'tea_shop', label: 'MUA TRÀ', icon: '🍵' },
];

export const DigitalMap: React.FC<DigitalMapProps> = ({ setActiveTab }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const polygonRef = useRef<L.Polygon | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);

  // Load spots from LocalStorage if customized, fallback to MAP_SPOTS
  const [spots, setSpots] = useState<MapSpot[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_SPOTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((s: MapSpot) => ({
            ...s,
            address: s.address ? s.address.replace(/tỉnh quảng ninh/gi, 'TP Quảng Ninh') : s.address
          }));
        }
      }
    } catch (e) {
      console.error('Failed to load local map spots', e);
    }
    return MAP_SPOTS;
  });

  const [selectedSpot, setSelectedSpot] = useState<MapSpot | null>(() => spots[0] || null);
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const [selectedVillage, setSelectedVillage] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentLayer, setCurrentLayer] = useState<MapLayerType>('satellite');
  
  // Geolocation & Directions
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [directionOrigin, setDirectionOrigin] = useState<string>('my_location');
  const [directionDestination, setDirectionDestination] = useState<string>('');
  const [directionMode, setDirectionMode] = useState<'driving' | 'two-wheeler' | 'walking'>('driving');
  const [directionsResult, setDirectionsResult] = useState<{ distance: string; duration: string; summary: string } | null>(null);
  const [showDirectionsPanel, setShowDirectionsPanel] = useState<boolean>(false);

  // Modals
  const [detailModalSpot, setDetailModalSpot] = useState<MapSpot | null>(null);
  const [adminModalOpen, setAdminModalOpen] = useState<boolean>(false);
  const [itinerariesOpen, setItinerariesOpen] = useState<boolean>(false);
  const [activeItinerary, setActiveItinerary] = useState<TravelItinerary | null>(null);

  // Filtered Spots
  const filteredSpots = spots.filter((spot) => {
    const matchesCategory = selectedCategory === 'all' || spot.category === selectedCategory;
    const matchesVillage = selectedVillage === 'all' ||
      (spot.village && (spot.village.includes(selectedVillage) || selectedVillage.includes(spot.village))) ||
      spot.address.includes(selectedVillage) ||
      spot.address.includes(selectedVillage.replace('Thôn ', ''));
    const matchesSearch = spot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          spot.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (spot.village && spot.village.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (spot.description && spot.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesVillage && matchesSearch;
  });

  // Save spots to localStorage and update state
  const handleSaveSpots = (updatedSpots: MapSpot[]) => {
    setSpots(updatedSpots);
    try {
      localStorage.setItem(LOCAL_STORAGE_SPOTS_KEY, JSON.stringify(updatedSpots));
    } catch (e) {
      console.error('Failed to save spots', e);
    }
  };

  const handleResetDefaults = () => {
    localStorage.removeItem(LOCAL_STORAGE_SPOTS_KEY);
    setSpots(MAP_SPOTS);
    setSelectedSpot(MAP_SPOTS[0]);
  };

  // Setup / Reconfigure Map Instance
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [DUONG_HOA_INFO.coordinates.lat, DUONG_HOA_INFO.coordinates.lng],
        zoom: 13,
        zoomControl: true,
      });

      // Layer Definition (Default is Satellite)
      const initialLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: '&copy; Esri &mdash; Vệ Tinh Độ Nét Cao Xã Đường Hoa | Cổng Thông Tin Du Lịch Số Xã Đường Hoa',
        maxZoom: 18,
      });

      initialLayer.addTo(map);
      tileLayerRef.current = initialLayer;

      // Draw administrative boundary of Đường Hoa
      if (DUONG_HOA_INFO.boundaryPolygon && DUONG_HOA_INFO.boundaryPolygon.length > 0) {
        const boundaryPolygon = L.polygon(DUONG_HOA_INFO.boundaryPolygon, {
          color: '#059669',
          fillColor: '#10b981',
          fillOpacity: 0.08,
          weight: 2.5,
          dashArray: '6, 6',
        }).addTo(map);

        boundaryPolygon.bindTooltip('Ranh Giới Địa Giới Hành Chính Xã Đường Hoa', {
          sticky: true,
          className: 'bg-emerald-950 text-emerald-200 text-xs font-semibold px-2 py-1 rounded shadow-md border-0',
        });

        polygonRef.current = boundaryPolygon;
      }

      mapInstanceRef.current = map;
    }

    return () => {
      // Map cleanup if component completely unmounts
    };
  }, []);

  // Update Tile Layer on Layer Toggle
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    let newLayerUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    let attribution = '&copy; Esri &mdash; Vệ Tinh Độ Nét Cao Xã Đường Hoa';

    if (currentLayer === 'topo') {
      newLayerUrl = 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png';
      attribution = '&copy; OpenTopoMap contributors';
    }

    const newLayer = L.tileLayer(newLayerUrl, {
      attribution: `${attribution} | Cổng Thông Tin Du Lịch Số Xã Đường Hoa`,
      maxZoom: currentLayer === 'satellite' ? 18 : 19,
    });

    newLayer.addTo(map);
    tileLayerRef.current = newLayer;
  }, [currentLayer]);

  // Update Markers when spots or selected spot changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    // Clear previous spot markers
    Object.values(markersRef.current).forEach((marker: L.Marker) => marker.remove());
    markersRef.current = {};

    // Only render markers for spots with verified/actual coordinates (No fake coordinates!)
    filteredSpots.forEach((spot) => {
      if (spot.lat === null || spot.lng === null || !spot.isVerifiedCoordinates) {
        return; // Skip markers for unverified coordinates as strictly required
      }

      const isSelected = selectedSpot?.id === spot.id;

      // Color coding & Icon mapping per category
      let badgeBg = '#047857'; // emerald
      let categoryIcon = '🍃';

      switch (spot.category) {
        case 'culture':
          badgeBg = '#991b1b'; // ruby red
          categoryIcon = '🏛️';
          break;
        case 'festival':
          badgeBg = '#c2410c'; // coral orange
          categoryIcon = '⛩️';
          break;
        case 'tea_area':
          badgeBg = '#065f46'; // deep emerald
          categoryIcon = '🍃';
          break;
        case 'sightseeing':
          badgeBg = '#0284c7'; // ocean blue
          categoryIcon = '🏞️';
          break;
        case 'experience':
          badgeBg = '#d97706'; // amber
          categoryIcon = '🧭';
          break;
        case 'cuisine':
          badgeBg = '#ea580c'; // orange
          categoryIcon = '🍲';
          break;
        case 'tea_shop':
          badgeBg = '#166534'; // forest green
          categoryIcon = '🍵';
          break;
        case 'admin':
          badgeBg = '#1e3a8a'; // navy
          categoryIcon = '🏢';
          break;
      }

      if (isSelected) {
        badgeBg = '#f59e0b'; // golden yellow active
      }

      const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div style="
            background: ${badgeBg};
            color: white;
            padding: ${isSelected ? '7px 12px' : '5px 9px'};
            border-radius: 9999px;
            font-size: ${isSelected ? '12px' : '11px'};
            font-weight: 700;
            box-shadow: ${isSelected ? '0 8px 24px rgba(245, 158, 11, 0.6)' : '0 4px 14px rgba(0,0,0,0.35)'};
            border: 2px solid white;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            white-space: nowrap;
            transform: translate(-50%, -100%) ${isSelected ? 'scale(1.08)' : 'scale(1)'};
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: pointer;
          ">
            <span>${categoryIcon}</span>
            <span>${spot.name}</span>
          </div>
        `,
        iconSize: [160, 36],
        iconAnchor: [80, 36],
      });

      const marker = L.marker([spot.lat, spot.lng], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        setSelectedSpot(spot);
      });

      markersRef.current[spot.id] = marker;
    });
  }, [filteredSpots, selectedSpot]);

  // Handle User Geolocation
  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert('Trình duyệt của bạn không hỗ trợ định vị GPS!');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });

        if (mapInstanceRef.current) {
          const map = mapInstanceRef.current;
          map.flyTo([latitude, longitude], 15, { duration: 1.2 });

          // Add / Update User GPS Marker
          if (userMarkerRef.current) {
            userMarkerRef.current.remove();
          }

          const userIcon = L.divIcon({
            className: 'user-gps-marker',
            html: `
              <div style="
                width: 22px;
                height: 22px;
                border-radius: 50%;
                background: #2563eb;
                border: 3px solid white;
                box-shadow: 0 0 0 6px rgba(37, 99, 235, 0.35);
                transform: translate(-50%, -50%);
              "></div>
            `,
            iconSize: [22, 22],
            iconAnchor: [11, 11],
          });

          const uMarker = L.marker([latitude, longitude], { icon: userIcon }).addTo(map);
          uMarker.bindTooltip('Vị trí hiện tại của bạn', { permanent: true, direction: 'top' });
          userMarkerRef.current = uMarker;
        }
      },
      (error) => {
        setIsLocating(false);
        alert(`Không thể xác định vị trí của bạn: ${error.message}`);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Reset to Commune Center
  const handleResetToCommune = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(
        [DUONG_HOA_INFO.coordinates.lat, DUONG_HOA_INFO.coordinates.lng],
        13,
        { duration: 1 }
      );
      setSelectedVillage('all');
      setSelectedCategory('all');
    }
  };

  const handleSelectSpot = (spot: MapSpot) => {
    setSelectedSpot(spot);
    if (spot.lat !== null && spot.lng !== null && spot.isVerifiedCoordinates) {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.flyTo([spot.lat, spot.lng], 15, { duration: 1.2 });
      }
    }
  };

  const handleSelectVillage = (villageName: string, center?: { lat: number; lng: number }) => {
    setSelectedVillage(villageName);
    if (center && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([center.lat, center.lng], 14, { duration: 1.2 });
    }
  };

  // Calculate Distance (Haversine Formula)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Open Direction Tool for a spot
  const handleOpenDirections = (spot: MapSpot) => {
    setDirectionDestination(spot.id);
    setShowDirectionsPanel(true);
    handleCalculateDirections(directionOrigin, spot.id, directionMode);
  };

  // Compute directions calculation & draw polyline
  const handleCalculateDirections = (originId: string, destId: string, mode: string) => {
    const destSpot = spots.find((s) => s.id === destId);
    if (!destSpot) return;

    let originCoords: { lat: number; lng: number } | null = null;
    let originName = '';

    if (originId === 'my_location') {
      if (!userLocation) {
        // Prompt user to enable GPS
        handleLocateMe();
        originName = 'Vị trí hiện tại của bạn';
      } else {
        originCoords = userLocation;
        originName = 'Vị trí GPS của bạn';
      }
    } else {
      const origSpot = spots.find((s) => s.id === originId);
      if (origSpot && origSpot.lat !== null && origSpot.lng !== null) {
        originCoords = { lat: origSpot.lat, lng: origSpot.lng };
        originName = origSpot.name;
      }
    }

    if (destSpot.lat === null || destSpot.lng === null || !destSpot.isVerifiedCoordinates) {
      setDirectionsResult({
        distance: 'Chưa có tọa độ GPS',
        duration: 'Chờ xác minh thực địa',
        summary: `Điểm đến "${destSpot.name}" đang trong quá trình khảo sát tọa độ thực địa chính thức. Nhấn nút "Mở Google Maps" bên dưới để điều hướng theo địa chỉ hành chính.`,
      });
      return;
    }

    if (originCoords) {
      const dist = calculateDistance(originCoords.lat, originCoords.lng, destSpot.lat, destSpot.lng);
      const distKm = dist.toFixed(1);
      
      let speedKmH = 40; // driving
      if (mode === 'two-wheeler') speedKmH = 30;
      if (mode === 'walking') speedKmH = 4.5;

      const durationMinutes = Math.max(3, Math.round((dist / speedKmH) * 60));

      setDirectionsResult({
        distance: `${distKm} km`,
        duration: `Khoảng ${durationMinutes} phút (${mode === 'walking' ? 'Đi bộ' : mode === 'two-wheeler' ? 'Xe máy' : 'Ô tô'})`,
        summary: `Lộ trình từ ${originName} đến ${destSpot.name} theo trục giao thông xã Đường Hoa, tỉnh Quảng Ninh.`,
      });

      // Draw polyline on Leaflet
      if (mapInstanceRef.current) {
        if (routeLineRef.current) {
          routeLineRef.current.remove();
        }

        const polyline = L.polyline(
          [
            [originCoords.lat, originCoords.lng],
            [destSpot.lat, destSpot.lng],
          ],
          {
            color: '#059669',
            weight: 5,
            dashArray: '8, 8',
            opacity: 0.8,
          }
        ).addTo(mapInstanceRef.current);

        mapInstanceRef.current.fitBounds(polyline.getBounds(), { padding: [60, 60] });
        routeLineRef.current = polyline;
      }
    }
  };

  // Generate Google Maps Directions URL
  const getGoogleMapsDirectionsLink = () => {
    const destSpot = spots.find((s) => s.id === directionDestination) || selectedSpot;
    if (!destSpot) return 'https://www.google.com/maps';

    let originParam = '';
    if (directionOrigin === 'my_location' && userLocation) {
      originParam = `${userLocation.lat},${userLocation.lng}`;
    } else if (directionOrigin !== 'my_location') {
      const origSpot = spots.find((s) => s.id === directionOrigin);
      if (origSpot && origSpot.lat !== null && origSpot.lng !== null) {
        originParam = `${origSpot.lat},${origSpot.lng}`;
      } else if (origSpot) {
        originParam = encodeURIComponent(`${origSpot.name}, ${origSpot.address}`);
      }
    }

    let destParam = '';
    if (destSpot.lat !== null && destSpot.lng !== null) {
      destParam = `${destSpot.lat},${destSpot.lng}`;
    } else {
      destParam = encodeURIComponent(`${destSpot.name}, ${destSpot.address}`);
    }

    let gMode = 'driving';
    if (directionMode === 'two-wheeler') gMode = 'two-wheeler';
    if (directionMode === 'walking') gMode = 'walking';

    let url = `https://www.google.com/maps/dir/?api=1&destination=${destParam}&travelmode=${gMode}`;
    if (originParam) {
      url += `&origin=${originParam}`;
    }
    return url;
  };

  // Activate Itinerary on Map
  const handleSelectItinerary = (itinerary: TravelItinerary) => {
    setActiveItinerary(itinerary);
    if (!mapInstanceRef.current) return;

    // Collect valid coordinates from itinerary stops
    const coords: [number, number][] = [];
    itinerary.stops.forEach((stop) => {
      const spot = spots.find((s) => s.id === stop.spotId);
      if (spot && spot.lat !== null && spot.lng !== null) {
        coords.push([spot.lat, spot.lng]);
      }
    });

    if (coords.length > 1) {
      if (routeLineRef.current) {
        routeLineRef.current.remove();
      }

      const polyline = L.polyline(coords, {
        color: '#d97706', // amber gold for itineraries
        weight: 6,
        dashArray: '10, 6',
        opacity: 0.9,
      }).addTo(mapInstanceRef.current);

      mapInstanceRef.current.fitBounds(polyline.getBounds(), { padding: [50, 50] });
      routeLineRef.current = polyline;
    }
  };

  return (
    <section className="py-10 bg-slate-50 min-h-screen relative" id="digital-map-module">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Module Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-2 shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              <span>MODULE BẢN ĐỒ DU LỊCH SỐ ĐƯỜNG HOA</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-emerald-950">
              Bản Đồ Địa Giới & Du Lịch Tương Tác Xã Đường Hoa
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
              Hệ thống định vị vị trí địa lý thực tế, tra cứu điểm văn hóa di sản (Đình Tó, Lễ hội Khỏi Kêm), danh trà OCOP, vùng đồi chè và điều hướng lộ trình chính thức tại xã Đường Hoa, TP Quảng Ninh.
            </p>
          </div>

          {/* Quick Utility Actions */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleLocateMe}
              disabled={isLocating}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
              title="Định vị vị trí GPS hiện tại của bạn"
            >
              <Crosshair className={`w-3.5 h-3.5 text-emerald-600 ${isLocating ? 'animate-spin' : ''}`} />
              <span>{isLocating ? 'Đang Định Vị...' : 'Vị Trí Của Tôi'}</span>
            </button>

            <button
              onClick={() => setItinerariesOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Route className="w-3.5 h-3.5" />
              <span>Gợi Ý Tuyến Du Lịch</span>
            </button>

            <button
              onClick={() => setAdminModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
              title="Dành cho cán bộ quản trị cập nhật tọa độ thực địa"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Quản Trị Điểm Đến</span>
            </button>
          </div>
        </div>

        {/* Administrative Villages Selector & Search */}
        <div className="bg-emerald-900/5 p-4 rounded-2xl border border-emerald-800/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5 uppercase tracking-wider">
                <Building2 className="w-4 h-4 text-emerald-700" />
                Các Thôn Trực Thuộc Xã Đường Hoa:
              </span>
              <button
                onClick={handleResetToCommune}
                className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                Xem Toàn Cảnh Xã
              </button>
            </div>
            
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedVillage('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  selectedVillage === 'all'
                    ? 'bg-emerald-800 text-white font-bold shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
                }`}
              >
                Tất Cả Thôn
              </button>
              {DUONG_HOA_INFO.villages?.map((v) => (
                <button
                  key={v.name}
                  onClick={() => handleSelectVillage(v.name, v.center)}
                  className={`px-2.5 py-1 rounded-lg text-xs transition-all ${
                    selectedVillage === v.name
                      ? 'bg-emerald-800 text-white font-bold shadow-xs'
                      : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
                  }`}
                >
                  📍 {v.name}
                </button>
              ))}
            </div>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên điểm, thôn, đồi chè..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white shadow-2xs"
            />
          </div>
        </div>

        {/* Directions Control Drawer (If toggled or active) */}
        {showDirectionsPanel && (
          <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-lg space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-emerald-700" />
                <h4 className="font-bold text-sm text-slate-900">
                  Công Cụ Chỉ Đường Du Lịch Xã Đường Hoa
                </h4>
              </div>
              <button
                onClick={() => {
                  setShowDirectionsPanel(false);
                  if (routeLineRef.current) routeLineRef.current.remove();
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {/* Origin */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Điểm Xuất Phát (A)</label>
                <select
                  value={directionOrigin}
                  onChange={(e) => {
                    setDirectionOrigin(e.target.value);
                    handleCalculateDirections(e.target.value, directionDestination, directionMode);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="my_location">📍 Vị trí GPS của bạn</option>
                  {spots.filter(s => s.isVerifiedCoordinates).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Destination */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Điểm Đến (B)</label>
                <select
                  value={directionDestination}
                  onChange={(e) => {
                    setDirectionDestination(e.target.value);
                    handleCalculateDirections(directionOrigin, e.target.value, directionMode);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 focus:ring-2 focus:ring-emerald-500"
                >
                  {spots.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} {!s.isVerifiedCoordinates ? '(Chờ xác minh GPS)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Mode */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Phương Tiện Di Chuyển</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setDirectionMode('driving');
                      handleCalculateDirections(directionOrigin, directionDestination, 'driving');
                    }}
                    className={`flex-1 py-2 rounded-xl font-bold transition-colors ${
                      directionMode === 'driving' ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Ô Tô
                  </button>
                  <button
                    onClick={() => {
                      setDirectionMode('two-wheeler');
                      handleCalculateDirections(directionOrigin, directionDestination, 'two-wheeler');
                    }}
                    className={`flex-1 py-2 rounded-xl font-bold transition-colors ${
                      directionMode === 'two-wheeler' ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Xe Máy
                  </button>
                  <button
                    onClick={() => {
                      setDirectionMode('walking');
                      handleCalculateDirections(directionOrigin, directionDestination, 'walking');
                    }}
                    className={`flex-1 py-2 rounded-xl font-bold transition-colors ${
                      directionMode === 'walking' ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Đi Bộ
                  </button>
                </div>
              </div>
            </div>

            {/* Directions Result Banner */}
            {directionsResult && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-emerald-950 text-sm">
                      Khoảng cách: {directionsResult.distance}
                    </span>
                    <span className="text-emerald-700 font-semibold">
                      • {directionsResult.duration}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] mt-0.5">
                    {directionsResult.summary}
                  </p>
                </div>

                <a
                  href={getGoogleMapsDirectionsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold shrink-0 flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <span>Mở Google Maps Dẫn Đường</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* Active Itinerary Notice Banner */}
        {activeItinerary && (
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs text-amber-950 shadow-xs">
            <div className="flex items-center gap-2">
              <Route className="w-4 h-4 text-amber-700" />
              <span>
                Đang hiển thị tuyến du lịch: <strong>{activeItinerary.title}</strong> ({activeItinerary.stops.length} điểm dừng)
              </span>
            </div>
            <button
              onClick={() => {
                setActiveItinerary(null);
                if (routeLineRef.current) routeLineRef.current.remove();
              }}
              className="font-bold text-amber-800 hover:underline"
            >
              Tắt tuyến
            </button>
          </div>
        )}

        {/* Main Map & Spots Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Spots Directory */}
          <div className="lg:col-span-4 space-y-3 max-h-[640px] overflow-y-auto pr-1">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider pb-1">
              Danh Mục Địa Điểm ({filteredSpots.length})
            </div>

            {filteredSpots.map((spot) => {
              const isSelected = selectedSpot?.id === spot.id;
              return (
                <div
                  key={spot.id}
                  onClick={() => handleSelectSpot(spot)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-950 text-white border-emerald-700 shadow-md ring-1 ring-emerald-500/50'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 shadow-2xs'
                  }`}
                >
                  <div className="flex gap-3">
                    <img
                      src={spot.image}
                      alt={spot.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="space-y-1 overflow-hidden flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block ${
                          isSelected ? 'bg-emerald-800 text-emerald-100' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {spot.categoryLabel}
                        </span>
                        
                        {spot.isVerifiedCoordinates ? (
                          <span className={`text-[9px] px-1.5 py-0.5 rounded font-semibold flex items-center gap-0.5 ${
                            isSelected ? 'bg-emerald-900 text-emerald-300' : 'bg-slate-100 text-emerald-700'
                          }`}>
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            GPS chuẩn
                          </span>
                        ) : (
                          <span className={`text-[9px] px-1.5 py-0.5 rounded font-semibold flex items-center gap-0.5 ${
                            isSelected ? 'bg-amber-950 text-amber-300' : 'bg-amber-100 text-amber-800'
                          }`}>
                            <AlertCircle className="w-2.5 h-2.5" />
                            Đang cập nhật GPS
                          </span>
                        )}
                      </div>

                      <h4 className="font-bold text-xs sm:text-sm truncate">
                        {spot.name}
                      </h4>
                      <p className={`text-[11px] truncate ${isSelected ? 'text-emerald-200/80' : 'text-slate-500'}`}>
                        {spot.address ? spot.address.replace(/tỉnh quảng ninh/gi, 'TP Quảng Ninh') : ''}
                      </p>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-1 text-[11px] text-amber-400 font-bold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{spot.rating || 5.0}</span>
                        </div>

                        <span className={`text-[11px] font-semibold ${isSelected ? 'text-emerald-300' : 'text-emerald-700'}`}>
                          Xem chi tiết &rarr;
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredSpots.length === 0 && (
              <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
                Không tìm thấy địa điểm nào phù hợp với bộ lọc hiện tại.
              </div>
            )}
          </div>

          {/* Center Map Box */}
          <div className="lg:col-span-8 space-y-4">
            
            <div className="relative h-[560px] w-full rounded-3xl overflow-hidden border border-slate-300 shadow-xl bg-slate-200">
              <div ref={mapContainerRef} className="w-full h-full z-10" />

              {/* Map Layer Switcher (Top Left) - Only Satellite and Topo */}
              <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-md rounded-xl p-1 border border-slate-200 shadow-md flex items-center gap-1 text-xs">
                <button
                  onClick={() => setCurrentLayer('satellite')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center gap-1.5 ${
                    currentLayer === 'satellite' ? 'bg-emerald-800 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                  title="Chế độ bản đồ vệ tinh độ nét cao"
                >
                  <span>🛰️</span>
                  <span>Vệ Tinh</span>
                </button>
                <button
                  onClick={() => setCurrentLayer('topo')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center gap-1.5 ${
                    currentLayer === 'topo' ? 'bg-emerald-800 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                  title="Chế độ bản đồ địa hình đồi núi & độ cao"
                >
                  <span>⛰️</span>
                  <span>Địa Hình</span>
                </button>
              </div>

              {/* Administrative Watermark Badge (Top Right) */}
              <div className="absolute top-3 right-3 z-20 bg-emerald-950/85 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-xl border border-emerald-500/30 flex items-center gap-1.5 shadow-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="font-semibold">Bản đồ số du lịch Xã Đường Hoa</span>
              </div>

              {/* Bottom Interactive Spot Info Card */}
              {selectedSpot && (
                <div className="absolute bottom-3 left-3 right-3 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-emerald-900/10 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <img
                      src={selectedSpot.image}
                      alt={selectedSpot.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 shadow-xs"
                    />
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                          {selectedSpot.categoryLabel}
                        </span>
                        {selectedSpot.isVerifiedCoordinates ? (
                          <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            Đã xác minh
                          </span>
                        ) : (
                          <span className="text-[10px] text-amber-700 font-semibold flex items-center gap-0.5">
                            <AlertCircle className="w-3 h-3 text-amber-600" />
                            Đang cập nhật vị trí
                          </span>
                        )}
                      </div>
                      
                      <h4 className="font-display font-bold text-sm sm:text-base text-emerald-950 truncate">
                        {selectedSpot.name}
                      </h4>
                      <p className="text-xs text-slate-500 truncate">
                        {selectedSpot.address ? selectedSpot.address.replace(/tỉnh quảng ninh/gi, 'TP Quảng Ninh') : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleOpenDirections(selectedSpot)}
                      className="px-3 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold text-xs flex items-center gap-1.5 transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Chỉ Đường</span>
                    </button>

                    <button
                      onClick={() => setDetailModalSpot(selectedSpot)}
                      className="px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                    >
                      <span>Xem Chi Tiết</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Commune Overview & Guide Bar */}
            <div className="bg-emerald-900 text-white rounded-3xl p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                <div className="flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-amber-400" />
                  <h4 className="font-display font-bold text-base text-emerald-100">
                    Hồ Sơ Địa Giới & Tài Nguyên Du Lịch Xã Đường Hoa
                  </h4>
                </div>
                <span className="text-[11px] bg-emerald-800 px-2.5 py-1 rounded-full text-emerald-200">
                  TP Quảng Ninh
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-emerald-950/50 p-3 rounded-xl border border-emerald-800/60">
                  <span className="text-emerald-400 block text-[11px]">Diện tích tự nhiên</span>
                  <strong className="text-sm text-white font-bold">{DUONG_HOA_INFO.area}</strong>
                </div>
                <div className="bg-emerald-950/50 p-3 rounded-xl border border-emerald-800/60">
                  <span className="text-emerald-400 block text-[11px]">Dân số toàn xã</span>
                  <strong className="text-sm text-white font-bold">{DUONG_HOA_INFO.population}</strong>
                </div>
                <div className="bg-emerald-950/50 p-3 rounded-xl border border-emerald-800/60">
                  <span className="text-emerald-400 block text-[11px]">Vùng chè trọng điểm</span>
                  <strong className="text-sm text-white font-bold">{DUONG_HOA_INFO.teaArea}</strong>
                </div>
                <div className="bg-emerald-950/50 p-3 rounded-xl border border-emerald-800/60">
                  <span className="text-emerald-400 block text-[11px]">Tọa độ trung tâm</span>
                  <strong className="text-sm text-white font-bold">21.3654° N, 107.7285° E</strong>
                </div>
              </div>

              <p className="text-[11px] text-emerald-200/80 leading-relaxed">
                Bản đồ số du lịch Xã Đường Hoa tuân thủ nghiêm ngặt nguyên tắc địa lý thực tế: Các điểm đã xác minh GPS được hiển thị chính xác theo tọa độ thực địa; các điểm đang khảo sát được ghi chú rõ ràng để đảm bảo trải nghiệm định vị chuẩn xác và tin cậy nhất cho du khách.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Detail Modal */}
      {detailModalSpot && (
        <SpotDetailModal
          spot={detailModalSpot}
          userCoords={userLocation}
          onClose={() => setDetailModalSpot(null)}
          onNavigate={(spot) => handleOpenDirections(spot)}
          setActiveTab={setActiveTab}
        />
      )}

      {/* Admin Management Modal */}
      <AdminSpotModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        spots={spots}
        onSaveSpots={handleSaveSpots}
        onResetDefaults={handleResetDefaults}
      />

      {/* Itineraries Modal */}
      <ItinerariesDrawer
        isOpen={itinerariesOpen}
        onClose={() => setItinerariesOpen(false)}
        spots={spots}
        onSelectItinerary={handleSelectItinerary}
        onFocusSpot={(spotId) => {
          const spot = spots.find((s) => s.id === spotId);
          if (spot) handleSelectSpot(spot);
        }}
      />
    </section>
  );
};
