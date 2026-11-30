import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Cake Shoppee Bakery coordinates (Near Abes Centre, Beside Himalaya Juice Center, Main Road, Narsipatnam)
const BAKERY_LOCATION = {
  name: "Cake Shoppee",
  lat: 17.66635,
  lng: 82.61015,
  pincode: "531116"
};

// High-density Narsipatnam Municipal Colonies, Landmarks & Wards
const NARSIPATNAM_LANDMARKS = [
  { name: "Abes Centre (Main Road)", aliases: ["abes", "abes center", "main road", "himalaya juice"], lat: 17.66635, lng: 82.61015, area: "Abes Centre (Main Road)", street: "Main Road", landmark: "Beside Himalaya Juice Center" },
  { name: "Tagarapu Veedhi", aliases: ["tagarapu", "tagarapu veedhi", "tagarapu street"], lat: 17.6675, lng: 82.6115, area: "Tagarapu Veedhi", street: "Tagarapu Veedhi", landmark: "Behind Municipal Office" },
  { name: "RTC Bus Stand & Complex", aliases: ["rtc", "bus stand", "bus complex", "depot"], lat: 17.6710, lng: 82.6150, area: "RTC Complex Area", street: "RTC Complex Road", landmark: "Near RTC Main Entrance" },
  { name: "Area Hospital & DSP Office", aliases: ["hospital", "area hospital", "police station", "dsp office"], lat: 17.6625, lng: 82.6130, area: "Area Hospital Road", street: "Hospital Road", landmark: "Near Area Hospital" },
  { name: "Balighattam & Sai Baba Temple", aliases: ["balighattam", "sai temple", "sai baba", "varaha river"], lat: 17.6540, lng: 82.6030, area: "Balighattam", street: "Balighattam Road", landmark: "Near Shirdi Sai Baba Temple" },
  { name: "Govt Degree & Junior College", aliases: ["college", "degree college", "college road", "junior college"], lat: 17.6740, lng: 82.6080, area: "College Road", street: "College Road", landmark: "Near Govt Degree College" },
  { name: "Peddaboddepalli", aliases: ["peddaboddepalli", "pedaboddepalli", "boddepalli"], lat: 17.6820, lng: 82.6200, area: "Peddaboddepalli", street: "Boddepalli Main Road", landmark: "Near Boddepalli Centre" },
  { name: "Ayyannapalem", aliases: ["ayyannapalem", "ayanna palem"], lat: 17.6660, lng: 82.6090, area: "Ayyannapalem", street: "Ayyannapalem Road", landmark: "Near Subhash Statue Junction" },
  { name: "NTR Stadium & Municipal Office", aliases: ["ntr stadium", "stadium", "municipal", "municipality"], lat: 17.6650, lng: 82.6120, area: "NTR Stadium Area", street: "Municipality Road", landmark: "Near NTR Stadium Gate" },
  { name: "Shanti Nagar & Housing Board", aliases: ["shanti nagar", "shantinagar", "housing board", "colony"], lat: 17.6690, lng: 82.6050, area: "Shanti Nagar", street: "Housing Board Colony Road", landmark: "Near Housing Board Colony" },
  { name: "Lingarajupeta", aliases: ["lingarajupeta", "lingaraju peta"], lat: 17.6590, lng: 82.6180, area: "Lingarajupeta", street: "Lingarajupeta Road", landmark: "Near Primary School" },
  { name: "Cinema Road & Sri Kanya Theatre", aliases: ["theatre", "sri kanya", "jagadamba", "cinema hall"], lat: 17.6680, lng: 82.6140, area: "Cinema Road", street: "Cinema Road", landmark: "Near Sri Kanya Theatre" },
  { name: "Gandhi Park & Old Post Office", aliases: ["gandhi park", "post office"], lat: 17.6670, lng: 82.6105, area: "Gandhi Park Area", street: "Main Road", landmark: "Near Gandhi Park" },
  { name: "Court Complex & Sub-Jail", aliases: ["court", "sub-jail", "sub collector"], lat: 17.6635, lng: 82.6080, area: "Court Complex Area", street: "Court Road", landmark: "Near Sub-Collector Office" },
  { name: "Saraswathi Nagar", aliases: ["saraswathi nagar", "saraswathi temple"], lat: 17.6720, lng: 82.6120, area: "Saraswathi Nagar", street: "Saraswathi Nagar Road", landmark: "Near Saraswathi Temple" },
  { name: "Sundaraiah Nagar", aliases: ["sundaraiah nagar", "sundarayya"], lat: 17.6750, lng: 82.6170, area: "Sundaraiah Nagar", street: "Sundaraiah Nagar Road", landmark: "Near Community Hall" },
  { name: "Bapuji Nagar", aliases: ["bapuji nagar", "bapuji"], lat: 17.6685, lng: 82.6070, area: "Bapuji Nagar", street: "Bapuji Nagar Road", landmark: "Near Bapuji Park" },
  { name: "Teachers Colony", aliases: ["teachers colony"], lat: 17.6715, lng: 82.6060, area: "Teachers Colony", street: "Teachers Colony Road", landmark: "Near Teachers Colony Hall" },
  { name: "Venkatanagaram", aliases: ["venkatanagaram", "venkata nagaram"], lat: 17.6640, lng: 82.6160, area: "Venkatanagaram", street: "Venkatanagaram Road", landmark: "Near Venkatanagaram Centre" },
  { name: "Neelampeta", aliases: ["neelampeta", "neelam peta"], lat: 17.6610, lng: 82.6060, area: "Neelampeta", street: "Neelampeta Road", landmark: "Near Neelampeta Junction" },
  { name: "Dharmavaram", aliases: ["dharmavaram", "kotauratla road"], lat: 17.6760, lng: 82.6250, area: "Dharmavaram", street: "Kotauratla Road", landmark: "Near Bypass Junction" },
  { name: "Komatipalem", aliases: ["komatipalem", "komati veedhi"], lat: 17.6615, lng: 82.6210, area: "Komatipalem", street: "Komatipalem Veedhi", landmark: "Near Komatipalem Centre" },
  { name: "Pedagollapalle", aliases: ["pedagollapalle", "gollapalle"], lat: 17.6580, lng: 82.6230, area: "Pedagollapalle", street: "Pedagollapalle Road", landmark: "Near Primary School" },
  { name: "Chinagollapalle", aliases: ["chinagollapalle"], lat: 17.6550, lng: 82.6260, area: "Chinagollapalle", street: "Chinagollapalle Road", landmark: "Near Chinagollapalle Centre" },
  { name: "Vemulapudi Road", aliases: ["vemulapudi", "vemulapudi road"], lat: 17.6690, lng: 82.6220, area: "Vemulapudi Road Area", street: "Vemulapudi Road", landmark: "Near Bypass Bridge" },
  { name: "Burugupalem", aliases: ["burugupalem", "burugu palem"], lat: 17.6880, lng: 82.6120, area: "Burugupalem", street: "Burugupalem Road", landmark: "Near Burugupalem Centre" }
];

// Haversine formula to calculate distance in km
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return Math.round((R * c) * 10) / 10;
}

// Standard Open Location Code (Google Plus Code generator)
function getGooglePlusCode(latitude, longitude) {
  const CODE_ALPHABET = '23456789CFGHJMPQRVWX';
  let lat = Math.min(90, Math.max(-90, latitude));
  let lng = Math.min(180, Math.max(-180, longitude));
  if (lat === 90) lat = 89.999999;
  
  let latVal = lat + 90;
  let lngVal = lng + 180;
  let code = '';
  const latSteps = [20, 1, 0.05, 0.0025, 0.000125];
  const lngSteps = [20, 1, 0.05, 0.0025, 0.000125];
  for (let i = 0; i < 5; i++) {
    const latDigit = Math.floor(latVal / latSteps[i]);
    const lngDigit = Math.floor(lngVal / lngSteps[i]);
    latVal -= latDigit * latSteps[i];
    lngVal -= lngDigit * lngSteps[i];
    code += CODE_ALPHABET[latDigit] + CODE_ALPHABET[lngDigit];
    if (i === 3) code += '+';
  }
  const row = Math.floor(latVal / (0.000125 / 5));
  const col = Math.floor(lngVal / (0.000125 / 4));
  const gridIndex = Math.min(19, Math.max(0, row * 4 + col));
  const gridChar = CODE_ALPHABET[gridIndex] || '';

  return code.slice(4) + gridChar;
}

// Universal live reverse geocoding engine (Zero hardcoded town bias - Works worldwide)
async function resolveCoordinatesLive(lat, lng) {
  // 1. Try Photon Komoot (Fast, POI & landmark rich worldwide)
  try {
    const controller = new AbortController();
    const tId = setTimeout(() => controller.abort(), 3500);
    const pRes = await fetch(`https://photon.komoot.io/reverse?lat=${lat}&lon=${lng}`, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 CakeShoppee/2.0' }
    });
    clearTimeout(tId);
    if (pRes.ok) {
      const pData = await pRes.json();
      if (pData && pData.features && pData.features.length > 0) {
        const p = pData.features[0].properties;
        const name = p.name && !/^\d+$/.test(p.name) ? p.name : '';
        const street = p.street || '';
        const locality = p.locality || p.district || p.suburb || '';
        const city = p.city || p.town || p.county || '';
        const state = p.state || '';
        const postcode = p.postcode || '';

        const parts = [name, street, locality, city, state].filter(Boolean);
        const unique = [...new Set(parts)];
        if (unique.length > 0) {
          const formatted = unique.join(', ') + (postcode ? ` - ${postcode}` : '');
          return {
            name,
            street,
            area: locality || city || name,
            city: city || locality,
            state,
            postcode,
            formatted,
            words: unique.join(', ')
          };
        }
      }
    }
  } catch (err) {
    // Continue
  }

  // 2. Try OpenStreetMap Nominatim
  try {
    const controller = new AbortController();
    const tId = setTimeout(() => controller.abort(), 3500);
    const nomRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'CakeShoppeeBakery/2.0 (order@cakeshoppee.com)',
        'Accept-Language': 'en'
      }
    });
    clearTimeout(tId);
    if (nomRes.ok) {
      const nData = await nomRes.json();
      if (nData && nData.address) {
        const a = nData.address;
        const rawRoad = a.road || a.pedestrian || a.street || '';
        const road = rawRoad && !/^(SH|MDR|NH|State Highway)/i.test(rawRoad) ? rawRoad : '';
        const suburb = a.suburb || a.neighbourhood || a.quarter || a.residential || '';
        const town = a.city || a.town || a.village || a.county || '';
        const state = a.state || '';
        const postcode = a.postcode || '';
        const name = nData.name && nData.name !== town && nData.name !== road ? nData.name : '';

        const parts = [name, road, suburb, town, state].filter(Boolean);
        const unique = [...new Set(parts)];
        if (unique.length > 0) {
          const formatted = unique.join(', ') + (postcode ? ` - ${postcode}` : '');
          return {
            name,
            street: road,
            area: suburb || town,
            city: town,
            state,
            postcode,
            formatted,
            words: unique.join(', ')
          };
        }
      }
    }
  } catch (err) {
    // Continue
  }

  // 3. Try BigDataCloud Client Reverse Geocode
  try {
    const controller = new AbortController();
    const tId = setTimeout(() => controller.abort(), 3000);
    const bdcRes = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
      { signal: controller.signal }
    );
    clearTimeout(tId);
    if (bdcRes.ok) {
      const bData = await bdcRes.json();
      if (bData) {
        const locality = bData.locality || '';
        const city = bData.city || locality;
        const state = bData.principalSubdivision || '';
        const postcode = bData.postcode || '';
        const parts = [locality, city, state].filter(Boolean);
        const unique = [...new Set(parts)];
        if (unique.length > 0) {
          return {
            name: '',
            street: '',
            area: locality || city,
            city,
            state,
            postcode,
            formatted: unique.join(', ') + (postcode ? ` - ${postcode}` : ''),
            words: unique.join(', ')
          };
        }
      }
    }
  } catch (err) {
    // Continue
  }

  return null;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const latParam = searchParams.get('lat');
    const lngParam = searchParams.get('lng');
    const query = searchParams.get('q');
    const rawUrl = searchParams.get('url') || searchParams.get('link');

    // =========================================================================
    // Scenario 0: Parse & extract location from a Google Maps link
    // =========================================================================
    if (rawUrl && rawUrl.trim().length > 5) {
      let targetUrl = rawUrl.trim();
      if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
        targetUrl = 'https://' + targetUrl;
      }

      // Follow redirects to unpack shortened Google Maps URLs
      let resolvedUrl = targetUrl;
      let responseHtml = '';
      try {
        const headRes = await fetch(targetUrl, {
          method: 'GET',
          redirect: 'follow',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept-Language': 'en-IN,en;q=0.9'
          }
        });
        resolvedUrl = headRes.url || targetUrl;
        responseHtml = await headRes.text();
      } catch (err) {
        console.warn('Redirect resolution fallback:', err);
      }

      const decoded = decodeURIComponent(resolvedUrl);
      let parsedLat = null;
      let parsedLng = null;
      let placeName = '';

      // Pattern 1: Protobuf coordinate format common in Google Maps URLs: !3d<lat>!4d<lng>
      const protoMatch = decoded.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
      if (protoMatch) {
        parsedLat = parseFloat(protoMatch[1]);
        parsedLng = parseFloat(protoMatch[2]);
      }

      // Pattern 2: /place/<placeName>/@<lat>,<lng>
      if (parsedLat === null) {
        const placeMatch = decoded.match(/\/place\/([^/@]+)\/@(-?\d+\.\d+),(-?\d+\.\d+)/);
        if (placeMatch) {
          placeName = placeMatch[1].replace(/\+/g, ' ').trim();
          parsedLat = parseFloat(placeMatch[2]);
          parsedLng = parseFloat(placeMatch[3]);
        }
      }

      // Pattern 3: /search/<query>/@<lat>,<lng>
      if (parsedLat === null) {
        const searchMatch = decoded.match(/\/search\/([^/@]+)\/@(-?\d+\.\d+),(-?\d+\.\d+)/);
        if (searchMatch) {
          placeName = searchMatch[1].replace(/\+/g, ' ').trim();
          parsedLat = parseFloat(searchMatch[2]);
          parsedLng = parseFloat(searchMatch[3]);
        }
      }

      // Pattern 4: ?q=lat,lng or ?q=name
      if (parsedLat === null) {
        const qMatch = decoded.match(/[?&]q=([^&]+)/);
        if (qMatch) {
          const qVal = qMatch[1].replace(/\+/g, ' ').trim();
          const coordsMatch = qVal.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
          if (coordsMatch) {
            parsedLat = parseFloat(coordsMatch[1]);
            parsedLng = parseFloat(coordsMatch[2]);
          } else {
            placeName = qVal;
          }
        }
      }

      // Pattern 5: /@lat,lng
      if (parsedLat === null) {
        const atMatch = decoded.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
        if (atMatch) {
          parsedLat = parseFloat(atMatch[1]);
          parsedLng = parseFloat(atMatch[2]);
        }
      }

      // Pattern 6: ll=lat,lng
      if (parsedLat === null) {
        const llMatch = decoded.match(/[?&]ll=(-?\d+\.\d+),(-?\d+\.\d+)/);
        if (llMatch) {
          parsedLat = parseFloat(llMatch[1]);
          parsedLng = parseFloat(llMatch[2]);
        }
      }

      // Pattern 7: Fallback to HTML meta tags (og:title, og:image or og:url with coords)
      if (parsedLat === null && responseHtml) {
        const htmlProto = responseHtml.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
        if (htmlProto) {
          parsedLat = parseFloat(htmlProto[1]);
          parsedLng = parseFloat(htmlProto[2]);
        }
        if (parsedLat === null) {
          const htmlAt = responseHtml.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
          if (htmlAt) {
            parsedLat = parseFloat(htmlAt[1]);
            parsedLng = parseFloat(htmlAt[2]);
          }
        }
        if (!placeName) {
          const ogTitleMatch = responseHtml.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["']/i) ||
                               responseHtml.match(/<meta[^>]*content=["']([^"']+)["'][^>]*property=["']og:title["']/i);
          if (ogTitleMatch && ogTitleMatch[1] && !ogTitleMatch[1].toLowerCase().includes('google maps')) {
            placeName = ogTitleMatch[1].trim();
          }
        }
      }

      if (parsedLat !== null && parsedLng !== null && !isNaN(parsedLat) && !isNaN(parsedLng)) {
        const dist = calculateDistance(BAKERY_LOCATION.lat, BAKERY_LOCATION.lng, parsedLat, parsedLng);
        const plusCode = getGooglePlusCode(parsedLat, parsedLng);
        const isNearShop = dist <= 15;

        // Perform live reverse geocoding on the parsed coordinates
        const live = await resolveCoordinatesLive(parsedLat, parsedLng);

        let finalPlaceText = placeName || '';
        let resolvedStreet = '';
        let resolvedArea = '';
        let resolvedCity = '';
        let resolvedPincode = '';
        let formattedAddress = '';

        if (live) {
          resolvedStreet = live.street || '';
          resolvedArea = live.area || '';
          resolvedCity = live.city || '';
          resolvedPincode = live.postcode || '';
          if (!finalPlaceText) {
            finalPlaceText = live.words || live.formatted;
          }
          formattedAddress = live.formatted || finalPlaceText;
        }

        // If very close to Narsipatnam bakery (< 15km) and area was generic, check closest local landmark
        if (isNearShop) {
          let closestLandmark = NARSIPATNAM_LANDMARKS[0];
          let minD = 99999;
          for (const lm of NARSIPATNAM_LANDMARKS) {
            const d = calculateDistance(parsedLat, parsedLng, lm.lat, lm.lng);
            if (d < minD) {
              minD = d;
              closestLandmark = lm;
            }
          }
          if (!resolvedArea && minD <= 2) {
            resolvedArea = closestLandmark.area;
          }
          if (!resolvedStreet && minD <= 1.5) {
            resolvedStreet = closestLandmark.street;
          }
          if (!resolvedCity) {
            resolvedCity = 'Narsipatnam';
          }
          if (!resolvedPincode) {
            resolvedPincode = '531116';
          }
        }

        if (!formattedAddress) {
          formattedAddress = [finalPlaceText, resolvedStreet, resolvedArea, resolvedCity].filter(Boolean).join(', ') || `Location (${parsedLat.toFixed(5)}, ${parsedLng.toFixed(5)})`;
          if (resolvedPincode) formattedAddress += ` - ${resolvedPincode}`;
        }

        const mapsLink = `https://maps.google.com/?q=${parsedLat},${parsedLng}`;

        return NextResponse.json({
          success: true,
          fromGoogleMapsLink: true,
          provider: 'google_maps_link',
          address: formattedAddress,
          wordsAddress: finalPlaceText || formattedAddress,
          placeName: finalPlaceText,
          plusCode: `${plusCode} ${resolvedCity || 'India'}`,
          plusCodeLocal: plusCode,
          area: resolvedArea || resolvedCity || 'Doorstep Location',
          city: resolvedCity,
          street: resolvedStreet,
          landmark: isNearShop ? 'Narsipatnam' : '',
          pincode: resolvedPincode,
          lat: parsedLat,
          lng: parsedLng,
          distanceKm: dist,
          estimatedTime: dist <= 1.5 ? "15-20 mins" : dist <= 3.5 ? "20-30 mins" : dist <= 8 ? "30-40 mins" : dist <= 15 ? "45-60 mins" : "Outside local range",
          isWithinDeliveryRange: dist <= 15,
          mapsUrl: mapsLink,
          resolvedUrl: resolvedUrl
        });
      }

      return NextResponse.json({
        success: false,
        error: 'Could not extract GPS coordinates from that Google Maps link. Please tap "Choose on Map" to set your pin directly.'
      }, { status: 400 });
    }

    const lat = parseFloat(latParam);
    const lng = parseFloat(lngParam);

    // =========================================================================
    // Scenario A: Landmark or colony search query
    // =========================================================================
    if (query && query.trim().length > 1) {
      const q = query.toLowerCase().trim();
      const matched = NARSIPATNAM_LANDMARKS.filter(item => 
        item.name.toLowerCase().includes(q) || 
        item.aliases.some(a => a.includes(q)) ||
        item.area.toLowerCase().includes(q)
      );

      const results = matched.map(m => {
        const dist = calculateDistance(BAKERY_LOCATION.lat, BAKERY_LOCATION.lng, m.lat, m.lng);
        return {
          name: m.name,
          area: m.area,
          street: m.street,
          landmark: m.landmark,
          lat: m.lat,
          lng: m.lng,
          pincode: "531116",
          distanceKm: dist,
          estimatedTime: dist <= 1.5 ? "15-20 mins" : dist <= 3.5 ? "20-30 mins" : "30-40 mins",
          formatted: `${m.street}, ${m.area}, Narsipatnam - 531116`
        };
      });

      return NextResponse.json({ success: true, results });
    }

    // =========================================================================
    // Scenario B: Reverse geocode coordinates
    // =========================================================================
    if (!isNaN(lat) && !isNaN(lng)) {
      const distance = calculateDistance(BAKERY_LOCATION.lat, BAKERY_LOCATION.lng, lat, lng);
      const plusCodeLocal = getGooglePlusCode(lat, lng);
      const isNearShop = distance <= 15;

      // Check for available external Geocoding API keys
      const GOOGLE_API_KEY = process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
      const LOCATIONIQ_KEY = process.env.LOCATIONIQ_API_KEY;

      // 1. PROVIDER 1: Google Maps Geocoding API (100% exact rooftop precision across India)
      if (GOOGLE_API_KEY) {
        try {
          const gRes = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_API_KEY}&language=en`,
            { next: { revalidate: 3600 } }
          );
          if (gRes.ok) {
            const gData = await gRes.json();
            if (gData.status === 'OK' && gData.results && gData.results.length > 0) {
              const best = gData.results[0];
              const comps = best.address_components || [];

              const getComp = (types) => {
                const found = comps.find(c => types.some(t => c.types.includes(t)));
                return found ? found.long_name : '';
              };

              const streetNumber = getComp(['street_number']);
              const premise = getComp(['premise', 'subpremise']);
              const route = getComp(['route']);
              const sublocality = getComp(['sublocality_level_1', 'sublocality', 'neighborhood']);
              const locality = getComp(['locality']);
              const district = getComp(['administrative_area_level_2']);
              const state = getComp(['administrative_area_level_1']) || 'Andhra Pradesh';
              const postalCode = getComp(['postal_code']);

              const buildingPart = [premise, streetNumber].filter(Boolean).join(', ');
              const areaPart = sublocality || locality || district;
              const streetPart = route;

              const cleanWords = [buildingPart, streetPart, areaPart, locality].filter(Boolean).join(', ');
              const cleanAddress = best.formatted_address || `${cleanWords} - ${postalCode}`;

              return NextResponse.json({
                success: true,
                provider: 'google_maps',
                address: cleanAddress,
                wordsAddress: cleanWords,
                plusCode: `${plusCodeLocal} ${locality || state}`,
                plusCodeLocal: plusCodeLocal,
                area: areaPart,
                village: locality,
                mandal: locality || district,
                street: streetPart,
                city: locality || district,
                landmark: '',
                pincode: postalCode || (isNearShop ? '531116' : ''),
                lat: lat,
                lng: lng,
                distanceKm: distance,
                estimatedTime: distance <= 1.5 ? "15-20 mins" : distance <= 3.5 ? "20-30 mins" : distance <= 8 ? "30-40 mins" : distance <= 15 ? "45-60 mins" : "Outside local range",
                isWithinDeliveryRange: isNearShop,
                mapsUrl: `https://maps.google.com/?q=${lat},${lng}`
              });
            }
          }
        } catch (gErr) {
          console.warn('Google Maps Geocode failed, falling back:', gErr);
        }
      }

      // 2. PROVIDER 2: LocationIQ API (Free tier: 5,000 free requests/day)
      if (LOCATIONIQ_KEY) {
        try {
          const lRes = await fetch(
            `https://us1.locationiq.com/v1/reverse?key=${LOCATIONIQ_KEY}&lat=${lat}&lon=${lng}&format=json&accept-language=en`
          );
          if (lRes.ok) {
            const lData = await lRes.json();
            if (lData && lData.address) {
              const la = lData.address;
              const lArea = la.neighbourhood || la.suburb || la.village || '';
              const lStreet = la.road || '';
              const lTown = la.town || la.city || '';
              const lPostcode = la.postcode || '';
              const words = [lStreet, lArea, lTown].filter(Boolean).join(', ');

              return NextResponse.json({
                success: true,
                provider: 'locationiq',
                address: lData.display_name || `${words} - ${lPostcode}`,
                wordsAddress: words,
                plusCode: `${plusCodeLocal} ${lTown || 'India'}`,
                plusCodeLocal: plusCodeLocal,
                area: lArea || lTown,
                village: lTown,
                mandal: lTown,
                street: lStreet,
                city: lTown,
                landmark: '',
                pincode: lPostcode,
                lat: lat,
                lng: lng,
                distanceKm: distance,
                estimatedTime: distance <= 1.5 ? "15-20 mins" : distance <= 3.5 ? "20-30 mins" : distance <= 8 ? "30-40 mins" : distance <= 15 ? "45-60 mins" : "Outside local range",
                isWithinDeliveryRange: isNearShop,
                mapsUrl: `https://maps.google.com/?q=${lat},${lng}`
              });
            }
          }
        } catch (lErr) {
          console.warn('LocationIQ geocode failed, falling back:', lErr);
        }
      }

      // 3. PROVIDER 3: Live Universal Geocoding Engine (Photon Komoot + OpenStreetMap + BigDataCloud)
      const liveEngine = await resolveCoordinatesLive(lat, lng);
      if (liveEngine && liveEngine.words) {
        let liveArea = liveEngine.area || '';
        let liveStreet = liveEngine.street || '';
        let liveCity = liveEngine.city || '';
        let livePincode = liveEngine.postcode || '';

        // If coordinates are in Narsipatnam local area (< 15km), check if there is an exact known landmark
        if (isNearShop) {
          let closestLandmark = NARSIPATNAM_LANDMARKS[0];
          let minD = 99999;
          for (const lm of NARSIPATNAM_LANDMARKS) {
            const d = calculateDistance(lat, lng, lm.lat, lm.lng);
            if (d < minD) {
              minD = d;
              closestLandmark = lm;
            }
          }
          if (!liveArea && minD <= 2) {
            liveArea = closestLandmark.area;
          }
          if (!liveStreet && minD <= 1.5) {
            liveStreet = closestLandmark.street;
          }
          if (!liveCity) {
            liveCity = 'Narsipatnam';
          }
          if (!livePincode) {
            livePincode = '531116';
          }
        }

        const liveAddress = liveEngine.formatted || ([liveStreet, liveArea, liveCity, liveEngine.state].filter(Boolean).join(', ') + (livePincode ? ` - ${livePincode}` : ''));

        return NextResponse.json({
          success: true,
          provider: 'live_universal_engine',
          address: liveAddress,
          wordsAddress: liveEngine.words,
          plusCode: `${plusCodeLocal} ${liveCity || liveEngine.state || 'India'}`,
          plusCodeLocal: plusCodeLocal,
          area: liveArea || liveCity || 'Doorstep Location',
          village: liveCity,
          city: liveCity,
          mandal: liveCity,
          street: liveStreet,
          landmark: liveEngine.name || '',
          pincode: livePincode,
          lat: lat,
          lng: lng,
          distanceKm: distance,
          estimatedTime: distance <= 1.5 ? "15-20 mins" : distance <= 3.5 ? "20-30 mins" : distance <= 8 ? "30-40 mins" : distance <= 15 ? "45-60 mins" : "Outside local range",
          isWithinDeliveryRange: isNearShop,
          mapsUrl: `https://maps.google.com/?q=${lat},${lng}`
        });
      }

      // 4. Fallback if network services are unreachable
      let fallbackArea = 'Doorstep Location';
      let fallbackCity = '';
      let fallbackPincode = '';

      if (isNearShop) {
        let closestLandmark = NARSIPATNAM_LANDMARKS[0];
        let minD = 99999;
        for (const lm of NARSIPATNAM_LANDMARKS) {
          const d = calculateDistance(lat, lng, lm.lat, lm.lng);
          if (d < minD) {
            minD = d;
            closestLandmark = lm;
          }
        }
        fallbackArea = closestLandmark.area;
        fallbackCity = 'Narsipatnam';
        fallbackPincode = '531116';
      }

      const fallbackAddress = isNearShop 
        ? `${fallbackArea}, Narsipatnam - 531116` 
        : `GPS Spot (${lat.toFixed(5)}, ${lng.toFixed(5)})`;

      return NextResponse.json({
        success: true,
        provider: 'fallback_coordinates',
        address: fallbackAddress,
        wordsAddress: fallbackAddress,
        plusCode: `${plusCodeLocal} ${fallbackCity || 'India'}`,
        plusCodeLocal: plusCodeLocal,
        area: fallbackArea,
        village: fallbackCity,
        city: fallbackCity,
        mandal: fallbackCity,
        street: '',
        landmark: '',
        pincode: fallbackPincode,
        lat: lat,
        lng: lng,
        distanceKm: distance,
        estimatedTime: distance <= 1.5 ? "15-20 mins" : distance <= 3.5 ? "20-30 mins" : distance <= 8 ? "30-40 mins" : distance <= 15 ? "45-60 mins" : "Outside local range",
        isWithinDeliveryRange: isNearShop,
        mapsUrl: `https://maps.google.com/?q=${lat},${lng}`
      });
    }

    return NextResponse.json({ success: false, error: 'Provide lat & lng or url or query q' }, { status: 400 });
  } catch (error) {
    console.error('Geocode route error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
