import { RiverRoute } from '../types';

export const mockRivers: Record<string, RiverRoute> = {
  ganga: {
    id: 'ganga',
    name: 'Ganga River',
    source: 'Gangotri Glacier, Uttarakhand',
    basin: 'Ganges Basin',
    lengthKm: 2525,
    tributaries: ['Yamuna', 'Ghaghara', 'Son', 'Kosi', 'Gandak', 'Ramganga'],
    path: [
      { lat: 30.9838, lng: 79.0661 }, // Source
      { lat: 30.1436, lng: 78.2678 }, // Rishikesh
      { lat: 29.9457, lng: 78.1642 }, // Haridwar
      { lat: 28.9845, lng: 77.7064 }, // Muzaffarnagar region
      { lat: 27.2046, lng: 78.0078 }, // Near Kanpur border
      { lat: 26.4499, lng: 80.3319 }, // Kanpur
      { lat: 25.4358, lng: 81.8463 }, // Prayagraj (Allahabad)
      { lat: 25.5941, lng: 85.1376 }, // Patna
      { lat: 24.8170, lng: 87.8315 }, // Farakka
      { lat: 22.5726, lng: 88.3639 }, // Kolkata / Hooghly
    ],
    towns: [
      {
        id: 'g-town-1',
        name: 'Haridwar',
        population: 310000,
        coordinates: { lat: 29.9457, lng: 78.1642 },
        distanceFromSourceKm: 250,
        waterUsage: 'Religious bathing, municipal drinking water',
        drinkingWaterDependency: 'High (treated)',
        riskLevel: 'Moderate',
        statusMessage: 'High pilgrim influx impacting organic load during festivals.',
      },
      {
        id: 'g-town-2',
        name: 'Kanpur',
        population: 2920000,
        coordinates: { lat: 26.4499, lng: 80.3319 },
        distanceFromSourceKm: 1000,
        waterUsage: 'Industrial tanning, municipal supply, irrigation',
        drinkingWaterDependency: 'Critical',
        riskLevel: 'Critical',
        statusMessage: 'Severe industrial effluent discharge detected from tanneries.',
      },
      {
        id: 'g-town-3',
        name: 'Prayagraj',
        population: 1530000,
        coordinates: { lat: 25.4358, lng: 81.8463 },
        distanceFromSourceKm: 1350,
        waterUsage: 'Confluence washing, municipal use',
        drinkingWaterDependency: 'Moderate',
        riskLevel: 'Moderate',
        statusMessage: 'Yamuna confluence dilution provides partial recovery.',
      },
      {
        id: 'g-town-4',
        name: 'Patna',
        population: 2350000,
        coordinates: { lat: 25.5941, lng: 85.1376 },
        distanceFromSourceKm: 1780,
        waterUsage: 'Municipal supply and domestic runoff',
        drinkingWaterDependency: 'High',
        riskLevel: 'High',
        statusMessage: 'Unchecked municipal sewage influx upstream of intake wells.',
      },
      {
        id: 'g-town-5',
        name: 'Varanasi',
        population: 1430000,
        coordinates: { lat: 25.3176, lng: 82.9739 },
        distanceFromSourceKm: 1580,
        waterUsage: 'Ghat rituals, municipal water treatment',
        drinkingWaterDependency: 'High',
        riskLevel: 'High',
        statusMessage: 'High fecal coliform and biological oxygen demand.',
      }
    ],
    industries: [
      {
        id: 'g-ind-1',
        name: 'Jajmau Tannery Cluster',
        category: 'Textile',
        coordinates: { lat: 26.4200, lng: 80.3800 },
        distanceFromRiverKm: 0.2,
        potentialPollutants: ['Chromium', 'Sulfides', 'High COD', 'High TDS'],
        dischargeInfo: 'CETP operational with intermittent untreated bypasses',
        riskLevel: 'Critical',
        verifiedDischarge: true,
        affectedTowns: ['Kanpur', 'Unnao'],
      },
      {
        id: 'g-ind-2',
        name: 'Kanpur Fertilizer & Chemical Works',
        category: 'Chemical',
        coordinates: { lat: 26.5100, lng: 80.2900 },
        distanceFromRiverKm: 1.5,
        potentialPollutants: ['Ammonia', 'Nitrates', 'Urea runoff'],
        dischargeInfo: 'Regular monitoring; compliant with secondary norms',
        riskLevel: 'High',
        verifiedDischarge: false,
        affectedTowns: ['Kanpur', 'Fatehpur'],
      },
      {
        id: 'g-ind-3',
        name: 'Patna Dairy & Food Processing Unit',
        category: 'Food Processing',
        coordinates: { lat: 25.6100, lng: 85.1000 },
        distanceFromRiverKm: 0.8,
        potentialPollutants: ['Organic waste', 'BOD', 'Fats and oils'],
        dischargeInfo: 'Effluent treatment plant active',
        riskLevel: 'Moderate',
        verifiedDischarge: false,
        affectedTowns: ['Patna'],
      }
    ],
    dams: [
      {
        id: 'g-dam-1',
        name: 'Tehri Dam',
        coordinates: { lat: 30.3780, lng: 78.4795 },
        capacityBcm: 3.54,
        currentWaterLevelMeters: 825.4,
        dischargeCusecs: 2400,
        status: 'Normal',
      },
      {
        id: 'g-dam-2',
        name: 'Farakka Barrage',
        coordinates: { lat: 24.8170, lng: 87.9170 },
        capacityBcm: 0.8,
        currentWaterLevelMeters: 22.1,
        dischargeCusecs: 45000,
        status: 'Releasing Water',
      }
    ],
    sensors: [
      {
        id: 'g-sensor-1',
        name: 'Ganga Station - Haridwar Upstream',
        coordinates: { lat: 29.9600, lng: 78.1800 },
        distanceFromSourceKm: 245,
        batteryLevel: 94,
        signalStrength: 'Excellent (4G IoT)',
        lastCommunication: '2 mins ago',
        status: 'Online',
        readings: {
          pH: 7.4,
          turbidityNtu: 4.2,
          temperatureC: 18.5,
          dissolvedOxygenMgL: 8.9,
          electricalConductivityUsCm: 145,
          tdsMgL: 95,
          nitrateMgL: 0.8,
          phosphateMgL: 0.2,
          ammoniaMgL: 0.1,
          bodMgL: 1.2,
          codMgL: 6.0,
        }
      },
      {
        id: 'g-sensor-2',
        name: 'Ganga Station - Kanpur Jajmau',
        coordinates: { lat: 26.4350, lng: 80.3600 },
        distanceFromSourceKm: 1005,
        batteryLevel: 82,
        signalStrength: 'Good (LoRaWAN)',
        lastCommunication: 'Just now',
        status: 'Warning',
        readings: {
          pH: 8.6,
          turbidityNtu: 38.5,
          temperatureC: 27.2,
          dissolvedOxygenMgL: 3.4,
          electricalConductivityUsCm: 980,
          tdsMgL: 640,
          nitrateMgL: 14.5,
          phosphateMgL: 5.8,
          ammoniaMgL: 6.2,
          bodMgL: 42.0,
          codMgL: 185.0,
        }
      },
      {
        id: 'g-sensor-3',
        name: 'Ganga Station - Varanasi Ghat',
        coordinates: { lat: 25.3000, lng: 82.9900 },
        distanceFromSourceKm: 1575,
        batteryLevel: 88,
        signalStrength: 'Excellent (4G IoT)',
        lastCommunication: '5 mins ago',
        status: 'Online',
        readings: {
          pH: 7.8,
          turbidityNtu: 18.2,
          temperatureC: 24.1,
          dissolvedOxygenMgL: 6.2,
          electricalConductivityUsCm: 450,
          tdsMgL: 290,
          nitrateMgL: 4.2,
          phosphateMgL: 1.9,
          ammoniaMgL: 1.8,
          bodMgL: 14.5,
          codMgL: 58.0,
        }
      }
    ],
    rainfall: {
      annualAverageMm: 1150,
      highestMonth: 'July',
      lowestMonth: 'November',
      monthlyDistribution: [
        { month: 'Jan', rainfallMm: 20 },
        { month: 'Feb', rainfallMm: 22 },
        { month: 'Mar', rainfallMm: 15 },
        { month: 'Apr', rainfallMm: 10 },
        { month: 'May', rainfallMm: 35 },
        { month: 'Jun', rainfallMm: 180 },
        { month: 'Jul', rainfallMm: 340 },
        { month: 'Aug', rainfallMm: 310 },
        { month: 'Sep', rainfallMm: 160 },
        { month: 'Oct', rainfallMm: 35 },
        { month: 'Nov', rainfallMm: 10 },
        { month: 'Dec', rainfallMm: 13 },
      ],
      historicalTrend: 'Monsoon precipitation showing higher variance and intense cloudburst events in upper basin.',
    }
  },
  yamuna: {
    id: 'yamuna',
    name: 'Yamuna River',
    source: 'Yamunotri Glacier, Uttarakhand',
    basin: 'Ganges Basin',
    lengthKm: 1376,
    tributaries: ['Tons', 'Hindon', 'Chambal', 'Betwa', 'Ken'],
    path: [
      { lat: 31.0100, lng: 78.4500 },
      { lat: 30.2900, lng: 77.5500 },
      { lat: 28.6139, lng: 77.2090 }, // Delhi
      { lat: 27.1767, lng: 78.0081 }, // Agra
      { lat: 26.4499, lng: 80.0219 }, // Etawah / Confluence area
      { lat: 25.4358, lng: 81.8463 }, // Prayagraj Confluence
    ],
    towns: [
      {
        id: 'y-town-1',
        name: 'New Delhi',
        population: 20000000,
        coordinates: { lat: 28.6139, lng: 77.2090 },
        distanceFromSourceKm: 380,
        waterUsage: 'Municipal drinking water supply, industrial cooling',
        drinkingWaterDependency: 'High',
        riskLevel: 'Critical',
        statusMessage: 'Frothing and high phosphate/ammonia levels due to untreated sewage influx.',
      },
      {
        id: 'y-town-2',
        name: 'Agra',
        population: 1760000,
        coordinates: { lat: 27.1767, lng: 78.0081 },
        distanceFromSourceKm: 580,
        waterUsage: 'Municipal supply and tourism heritage precinct',
        drinkingWaterDependency: 'High',
        riskLevel: 'Critical',
        statusMessage: 'Zero freshwater flow during lean seasons; stagnant anaerobic conditions.',
      },
      {
        id: 'y-town-3',
        name: 'Mathura',
        population: 560000,
        coordinates: { lat: 27.4924, lng: 77.6737 },
        distanceFromSourceKm: 510,
        waterUsage: 'Religious tourism, municipal supply',
        drinkingWaterDependency: 'Moderate',
        riskLevel: 'High',
        statusMessage: 'Oil refinery runoff and untreated municipal drain discharges.',
      }
    ],
    industries: [
      {
        id: 'y-ind-1',
        name: 'Mathura Oil Refinery (IOCL)',
        category: 'Chemical',
        coordinates: { lat: 27.5200, lng: 77.6500 },
        distanceFromRiverKm: 1.2,
        potentialPollutants: ['Hydrocarbons', 'Phenols', 'Sulfides', 'Oil & Grease'],
        dischargeInfo: 'Advanced tertiary treatment system installed with online BOD/COD analyzers',
        riskLevel: 'Moderate',
        verifiedDischarge: false,
        affectedTowns: ['Mathura', 'Agra'],
      },
      {
        id: 'y-ind-2',
        name: 'Delhi Okhla Industrial Drainage Drain No. 1',
        category: 'Sewage Treatment',
        coordinates: { lat: 28.5300, lng: 77.2800 },
        distanceFromRiverKm: 0.1,
        potentialPollutants: ['High Coliform', 'Ammonia', 'Synthetic Detergents', 'Heavy Metals'],
        dischargeInfo: 'Overloaded STPs causing untreated sewage spillover',
        riskLevel: 'Critical',
        verifiedDischarge: true,
        affectedTowns: ['New Delhi', 'Faridabad', 'Agra'],
      }
    ],
    dams: [
      {
        id: 'y-dam-1',
        name: 'Hathnikund Barrage',
        coordinates: { lat: 30.2900, lng: 77.5500 },
        capacityBcm: 0.05,
        currentWaterLevelMeters: 295.0,
        dischargeCusecs: 1200,
        status: 'Normal',
      }
    ],
    sensors: [
      {
        id: 'y-sensor-1',
        name: 'Yamuna Station - Wazirabad Barrage Delhi',
        coordinates: { lat: 28.7100, lng: 77.2300 },
        distanceFromSourceKm: 370,
        batteryLevel: 91,
        signalStrength: 'Excellent',
        lastCommunication: '1 min ago',
        status: 'Warning',
        readings: {
          pH: 8.1,
          turbidityNtu: 25.0,
          temperatureC: 26.5,
          dissolvedOxygenMgL: 2.1,
          electricalConductivityUsCm: 720,
          tdsMgL: 480,
          nitrateMgL: 11.2,
          phosphateMgL: 4.5,
          ammoniaMgL: 8.4,
          bodMgL: 38.0,
          codMgL: 140.0,
        }
      },
      {
        id: 'y-sensor-2',
        name: 'Yamuna Station - Agra Taj Mahal Downstream',
        coordinates: { lat: 27.1600, lng: 78.0400 },
        distanceFromSourceKm: 585,
        batteryLevel: 79,
        signalStrength: 'Good',
        lastCommunication: '8 mins ago',
        status: 'Offline',
        readings: {
          pH: 6.9,
          turbidityNtu: 45.0,
          temperatureC: 28.0,
          dissolvedOxygenMgL: 0.5,
          electricalConductivityUsCm: 1250,
          tdsMgL: 820,
          nitrateMgL: 18.0,
          phosphateMgL: 7.2,
          ammoniaMgL: 12.5,
          bodMgL: 65.0,
          codMgL: 240.0,
        }
      }
    ],
    rainfall: {
      annualAverageMm: 780,
      highestMonth: 'August',
      lowestMonth: 'November',
      monthlyDistribution: [
        { month: 'Jan', rainfallMm: 18 },
        { month: 'Feb', rainfallMm: 20 },
        { month: 'Mar', rainfallMm: 12 },
        { month: 'Apr', rainfallMm: 7 },
        { month: 'May', rainfallMm: 20 },
        { month: 'Jun', rainfallMm: 75 },
        { month: 'Jul', rainfallMm: 210 },
        { month: 'Aug', rainfallMm: 250 },
        { month: 'Sep', rainfallMm: 120 },
        { month: 'Oct', rainfallMm: 25 },
        { month: 'Nov', rainfallMm: 5 },
        { month: 'Dec', rainfallMm: 18 },
      ],
      historicalTrend: 'Prolonged dry spells in summer lead to extreme depletion of base river flow.',
    }
  },
  brahmaputra: {
    id: 'brahmaputra',
    name: 'Brahmaputra River',
    source: 'Angsi Glacier, Tibet Plateau',
    basin: 'Brahmaputra Basin',
    lengthKm: 2900,
    tributaries: ['Subansiri', 'Teesta', 'Manas', 'Barak', 'Dibang'],
    path: [
      { lat: 30.3300, lng: 82.2000 },
      { lat: 29.5000, lng: 95.0000 }, // Arunachal entry
      { lat: 27.5600, lng: 95.3300 }, // Dibrugarh
      { lat: 26.7500, lng: 94.2100 }, // Jorhat
      { lat: 26.1445, lng: 91.7362 }, // Guwahati
      { lat: 25.0592, lng: 89.6934 }, // Bangladesh border
    ],
    towns: [
      {
        id: 'b-town-1',
        name: 'Dibrugarh',
        population: 154000,
        coordinates: { lat: 27.4728, lng: 94.9120 },
        distanceFromSourceKm: 1100,
        waterUsage: 'Tea plantation irrigation, municipal supply',
        drinkingWaterDependency: 'High',
        riskLevel: 'Safe',
        statusMessage: 'High seasonal flood sediment load; good baseline dissolved oxygen.',
      },
      {
        id: 'b-town-2',
        name: 'Guwahati',
        population: 1150000,
        coordinates: { lat: 26.1445, lng: 91.7362 },
        distanceFromSourceKm: 1650,
        waterUsage: 'Municipal drinking water, river transport',
        drinkingWaterDependency: 'High',
        riskLevel: 'Moderate',
        statusMessage: 'Urban runoff from hill slopes and local drains during monsoon.',
      }
    ],
    industries: [
      {
        id: 'b-ind-1',
        name: 'Numaligarh Oil Refinery',
        category: 'Chemical',
        coordinates: { lat: 26.5800, lng: 93.7600 },
        distanceFromRiverKm: 3.5,
        potentialPollutants: ['Hydrocarbons', 'Spent caustic', 'Phenol'],
        dischargeInfo: 'Zero effluent discharge plant with bio-landfarming',
        riskLevel: 'Low',
        verifiedDischarge: false,
        affectedTowns: ['Golaghat', 'Jorhat'],
      }
    ],
    dams: [
      {
        id: 'b-dam-1',
        name: 'Ranganadi Hydroelectric Dam',
        coordinates: { lat: 27.3000, lng: 93.9000 },
        capacityBcm: 0.02,
        currentWaterLevelMeters: 560.2,
        dischargeCusecs: 3500,
        status: 'Normal',
      }
    ],
    sensors: [
      {
        id: 'b-sensor-1',
        name: 'Brahmaputra Station - Guwahati Pandu',
        coordinates: { lat: 26.1600, lng: 91.7200 },
        distanceFromSourceKm: 1645,
        batteryLevel: 98,
        signalStrength: 'Excellent',
        lastCommunication: 'Just now',
        status: 'Online',
        readings: {
          pH: 7.2,
          turbidityNtu: 120.0,
          temperatureC: 22.4,
          dissolvedOxygenMgL: 8.4,
          electricalConductivityUsCm: 180,
          tdsMgL: 110,
          nitrateMgL: 1.1,
          phosphateMgL: 0.3,
          ammoniaMgL: 0.2,
          bodMgL: 1.8,
          codMgL: 8.5,
        }
      }
    ],
    rainfall: {
      annualAverageMm: 2300,
      highestMonth: 'July',
      lowestMonth: 'December',
      monthlyDistribution: [
        { month: 'Jan', rainfallMm: 15 },
        { month: 'Feb', rainfallMm: 30 },
        { month: 'Mar', rainfallMm: 75 },
        { month: 'Apr', rainfallMm: 160 },
        { month: 'May', rainfallMm: 320 },
        { month: 'Jun', rainfallMm: 510 },
        { month: 'Jul', rainfallMm: 620 },
        { month: 'Aug', rainfallMm: 450 },
        { month: 'Sep', rainfallMm: 300 },
        { month: 'Oct', rainfallMm: 120 },
        { month: 'Nov', rainfallMm: 20 },
        { month: 'Dec', rainfallMm: 10 },
      ],
      historicalTrend: 'Heavy torrential rainfall leading to bank erosion and massive silt transportation.',
    }
  },
  godavari: {
    id: 'godavari',
    name: 'Godavari River',
    source: 'Trimbakeshwar, Nashik, Maharashtra',
    basin: 'Godavari Basin',
    lengthKm: 1465,
    tributaries: ['Pranahita', 'Indravati', 'Manjira', 'Sabari'],
    path: [
      { lat: 19.9975, lng: 73.5300 },
      { lat: 18.9900, lng: 80.0000 },
      { lat: 17.0000, lng: 81.7900 }, // Rajahmundry
      { lat: 16.7335, lng: 82.2382 }, // Bay of Bengal delta
    ],
    towns: [
      {
        id: 'god-town-1',
        name: 'Nashik',
        population: 1486000,
        coordinates: { lat: 19.9975, lng: 73.7898 },
        distanceFromSourceKm: 30,
        waterUsage: 'Wine industry, municipal drinking supply, agriculture',
        drinkingWaterDependency: 'High',
        riskLevel: 'Moderate',
        statusMessage: 'Kumbh Mela surges and agrochemical runoff.',
      },
      {
        id: 'god-town-2',
        name: 'Rajahmundry',
        population: 341000,
        coordinates: { lat: 17.0005, lng: 81.8040 },
        distanceFromSourceKm: 1400,
        waterUsage: 'Aquaculture, paper industry intake, municipal supply',
        drinkingWaterDependency: 'High',
        riskLevel: 'Safe',
        statusMessage: 'Good dilution from upstream reservoirs.',
      }
    ],
    industries: [
      {
        id: 'god-ind-1',
        name: 'Bhadrachalam Paperboards (ITC)',
        category: 'Paper & Pulp',
        coordinates: { lat: 17.6700, lng: 80.8900 },
        distanceFromRiverKm: 0.5,
        potentialPollutants: ['Lignin', 'Chlorinated organic compounds', 'BOD', 'AOX'],
        dischargeInfo: 'Advanced elemental chlorine-free bleaching and recovery units',
        riskLevel: 'Moderate',
        verifiedDischarge: false,
        affectedTowns: ['Bhadrachalam', 'Kovvur'],
      }
    ],
    dams: [
      {
        id: 'god-dam-1',
        name: 'Polavaram Dam Project',
        coordinates: { lat: 17.2500, lng: 81.5700 },
        capacityBcm: 2.1,
        currentWaterLevelMeters: 35.0,
        dischargeCusecs: 18000,
        status: 'Normal',
      }
    ],
    sensors: [
      {
        id: 'god-sensor-1',
        name: 'Godavari Station - Rajahmundry Bridge',
        coordinates: { lat: 17.0100, lng: 81.7800 },
        distanceFromSourceKm: 1405,
        batteryLevel: 95,
        signalStrength: 'Excellent',
        lastCommunication: '4 mins ago',
        status: 'Online',
        readings: {
          pH: 7.6,
          turbidityNtu: 8.5,
          temperatureC: 27.0,
          dissolvedOxygenMgL: 7.8,
          electricalConductivityUsCm: 290,
          tdsMgL: 185,
          nitrateMgL: 2.1,
          phosphateMgL: 0.6,
          ammoniaMgL: 0.4,
          bodMgL: 3.2,
          codMgL: 15.0,
        }
      }
    ],
    rainfall: {
      annualAverageMm: 1100,
      highestMonth: 'August',
      lowestMonth: 'April',
      monthlyDistribution: [
        { month: 'Jan', rainfallMm: 5 },
        { month: 'Feb', rainfallMm: 8 },
        { month: 'Mar', rainfallMm: 12 },
        { month: 'Apr', rainfallMm: 20 },
        { month: 'May', rainfallMm: 45 },
        { month: 'Jun', rainfallMm: 160 },
        { month: 'Jul', rainfallMm: 310 },
        { month: 'Aug', rainfallMm: 340 },
        { month: 'Sep', rainfallMm: 180 },
        { month: 'Oct', rainfallMm: 60 },
        { month: 'Nov', rainfallMm: 15 },
        { month: 'Dec', rainfallMm: 5 },
      ],
      historicalTrend: 'Stable south-west monsoon pattern with periodic flash floods in upper Godavari basin.',
    }
  },
  krishna: {
    id: 'krishna',
    name: 'Krishna River',
    source: 'Mahabaleshwar, Maharashtra',
    basin: 'Krishna Basin',
    lengthKm: 1400,
    tributaries: ['Tungabhadra', 'Bhima', 'Muci', 'Malaprabha'],
    path: [
      { lat: 17.9200, lng: 73.6600 },
      { lat: 16.5000, lng: 80.6400 }, // Vijayawada
      { lat: 15.8500, lng: 80.8500 }, // Hamsaladeevi
    ],
    towns: [
      {
        id: 'k-town-1',
        name: 'Vijayawada',
        population: 1048000,
        coordinates: { lat: 16.5062, lng: 80.6480 },
        distanceFromSourceKm: 1300,
        waterUsage: 'Agricultural canal irrigation, municipal drinking water',
        drinkingWaterDependency: 'High',
        riskLevel: 'Moderate',
        statusMessage: 'Agrochemical runoff and urban sewage near Prakasham Barrage.',
      }
    ],
    industries: [
      {
        id: 'k-ind-1',
        name: 'Vijayawada Thermal Power Station (VTPS)',
        category: 'Thermal Power',
        coordinates: { lat: 16.5500, lng: 80.6000 },
        distanceFromRiverKm: 1.0,
        potentialPollutants: ['Thermal pollution', 'Fly ash residue', 'Heavy metals'],
        dischargeInfo: 'Ash pond settling basins monitored regularly',
        riskLevel: 'Moderate',
        verifiedDischarge: false,
        affectedTowns: ['Vijayawada', 'Gudivada'],
      }
    ],
    dams: [
      {
        id: 'k-dam-1',
        name: 'Nagarjuna Sagar Dam',
        coordinates: { lat: 16.5700, lng: 79.3100 },
        capacityBcm: 11.47,
        currentWaterLevelMeters: 555.0,
        dischargeCusecs: 12000,
        status: 'Normal',
      }
    ],
    sensors: [
      {
        id: 'k-sensor-1',
        name: 'Krishna Station - Vijayawada Prakasham Barrage',
        coordinates: { lat: 16.5100, lng: 80.6200 },
        distanceFromSourceKm: 1305,
        batteryLevel: 92,
        signalStrength: 'Good',
        lastCommunication: '3 mins ago',
        status: 'Online',
        readings: {
          pH: 7.9,
          turbidityNtu: 14.0,
          temperatureC: 28.5,
          dissolvedOxygenMgL: 6.9,
          electricalConductivityUsCm: 340,
          tdsMgL: 220,
          nitrateMgL: 3.2,
          phosphateMgL: 0.9,
          ammoniaMgL: 0.5,
          bodMgL: 4.5,
          codMgL: 21.0,
        }
      }
    ],
    rainfall: {
      annualAverageMm: 950,
      highestMonth: 'August',
      lowestMonth: 'February',
      monthlyDistribution: [
        { month: 'Jan', rainfallMm: 3 },
        { month: 'Feb', rainfallMm: 5 },
        { month: 'Mar', rainfallMm: 10 },
        { month: 'Apr', rainfallMm: 25 },
        { month: 'May', rainfallMm: 60 },
        { month: 'Jun', rainfallMm: 140 },
        { month: 'Jul', rainfallMm: 280 },
        { month: 'Aug', rainfallMm: 300 },
        { month: 'Sep', rainfallMm: 150 },
        { month: 'Oct', rainfallMm: 90 },
        { month: 'Nov', rainfallMm: 25 },
        { month: 'Dec', rainfallMm: 5 },
      ],
      historicalTrend: 'Semi-arid basin characteristics with severe water stress during drought cycles.',
    }
  },
  kaveri: {
    id: 'kaveri',
    name: 'Kaveri (Cauvery) River',
    source: 'Talakaveri, Brahmagiri Hills, Karnataka',
    basin: 'Kaveri Basin',
    lengthKm: 800,
    tributaries: ['Hemavati', 'Kabini', 'Arkavathy', 'Amaravati'],
    path: [
      { lat: 12.3800, lng: 75.4800 },
      { lat: 12.4244, lng: 76.9037 }, // Srirangapatna
      { lat: 10.7905, lng: 78.7047 }, // Tiruchirappalli
      { lat: 11.1085, lng: 79.8430 }, // Poompuhar delta
    ],
    towns: [
      {
        id: 'kau-town-1',
        name: 'Mysuru',
        population: 1285000,
        coordinates: { lat: 12.2958, lng: 76.6394 },
        distanceFromSourceKm: 140,
        waterUsage: 'Municipal drinking supply, heritage tourism',
        drinkingWaterDependency: 'High',
        riskLevel: 'Safe',
        statusMessage: 'Well-managed municipal sewage treatment plants.',
      },
      {
        id: 'kau-town-2',
        name: 'Tiruchirappalli (Trichy)',
        population: 916000,
        coordinates: { lat: 10.7905, lng: 78.7047 },
        distanceFromSourceKm: 650,
        waterUsage: 'Agricultural paddy irrigation, temple precinct water',
        drinkingWaterDependency: 'High',
        riskLevel: 'Moderate',
        statusMessage: 'Low summer flow compounded by upstream irrigation extraction.',
      }
    ],
    industries: [
      {
        id: 'kau-ind-1',
        name: 'Punalur Paper & Agro Mills Sector',
        category: 'Paper & Pulp',
        coordinates: { lat: 11.0500, lng: 78.1200 },
        distanceFromRiverKm: 2.1,
        potentialPollutants: ['Cellulose fibers', 'Spent liquor', 'Chlorinated residues'],
        dischargeInfo: 'ZLD (Zero Liquid Discharge) standards being enforced',
        riskLevel: 'Moderate',
        verifiedDischarge: false,
        affectedTowns: ['Erode', 'Karur'],
      }
    ],
    dams: [
      {
        id: 'kau-dam-1',
        name: 'Krishnaraja Sagar (KRS) Dam',
        coordinates: { lat: 12.4200, lng: 76.5700 },
        capacityBcm: 1.37,
        currentWaterLevelMeters: 38.2,
        dischargeCusecs: 4200,
        status: 'Normal',
      }
    ],
    sensors: [
      {
        id: 'kau-sensor-1',
        name: 'Kaveri Station - Srirangam Grand Anicut',
        coordinates: { lat: 10.8400, lng: 78.7800 },
        distanceFromSourceKm: 660,
        batteryLevel: 96,
        signalStrength: 'Excellent',
        lastCommunication: '6 mins ago',
        status: 'Online',
        readings: {
          pH: 7.5,
          turbidityNtu: 9.2,
          temperatureC: 27.8,
          dissolvedOxygenMgL: 7.4,
          electricalConductivityUsCm: 260,
          tdsMgL: 170,
          nitrateMgL: 2.5,
          phosphateMgL: 0.5,
          ammoniaMgL: 0.3,
          bodMgL: 2.8,
          codMgL: 12.0,
        }
      }
    ],
    rainfall: {
      annualAverageMm: 1050,
      highestMonth: 'October',
      lowestMonth: 'March',
      monthlyDistribution: [
        { month: 'Jan', rainfallMm: 10 },
        { month: 'Feb', rainfallMm: 15 },
        { month: 'Mar', rainfallMm: 20 },
        { month: 'Apr', rainfallMm: 50 },
        { month: 'May', rainfallMm: 110 },
        { month: 'Jun', rainfallMm: 90 },
        { month: 'Jul', rainfallMm: 120 },
        { month: 'Aug', rainfallMm: 110 },
        { month: 'Sep', rainfallMm: 180 },
        { month: 'Oct', rainfallMm: 220 },
        { month: 'Nov', rainfallMm: 95 },
        { month: 'Dec', rainfallMm: 40 },
      ],
      historicalTrend: 'Unique bi-monsoonal rainfall pattern receiving both South-West and North-East monsoons.',
    }
  },
  narmada: {
    id: 'narmada',
    name: 'Narmada River',
    source: 'Amarkantak Plateau, Madhya Pradesh',
    basin: 'Narmada Basin',
    lengthKm: 1312,
    tributaries: ['Tawa', 'Banjar', 'Sher', 'Hiran'],
    path: [
      { lat: 22.6800, lng: 81.7500 },
      { lat: 23.1815, lng: 79.9864 }, // Jabalpur (Bhedaghat)
      { lat: 21.8297, lng: 74.9002 }, // Sardar Sarovar / Kevadia
      { lat: 21.7229, lng: 72.6151 }, // Bharuch estuary
    ],
    towns: [
      {
        id: 'n-town-1',
        name: 'Jabalpur',
        population: 1268000,
        coordinates: { lat: 23.1815, lng: 79.9864 },
        distanceFromSourceKm: 300,
        waterUsage: 'Marble rocks tourism, municipal water intake',
        drinkingWaterDependency: 'High',
        riskLevel: 'Safe',
        statusMessage: 'Rocky river bed provides natural aeration and pristine water quality.',
      }
    ],
    industries: [
      {
        id: 'n-ind-1',
        name: 'Narmada Cement Works',
        category: 'Mining',
        coordinates: { lat: 21.9000, lng: 75.1200 },
        distanceFromRiverKm: 4.0,
        potentialPollutants: ['Dust particulates', 'Alkaline runoff', 'Suspended solids'],
        dischargeInfo: 'Green belt barriers and settling tanks in place',
        riskLevel: 'Low',
        verifiedDischarge: false,
        affectedTowns: ['Barwani', 'Khargone'],
      }
    ],
    dams: [
      {
        id: 'n-dam-1',
        name: 'Sardar Sarovar Dam',
        coordinates: { lat: 21.8297, lng: 73.7500 },
        capacityBcm: 9.5,
        currentWaterLevelMeters: 132.8,
        dischargeCusecs: 15000,
        status: 'Normal',
      }
    ],
    sensors: [
      {
        id: 'n-sensor-1',
        name: 'Narmada Station - Jabalpur Bhedaghat',
        coordinates: { lat: 23.1300, lng: 79.8000 },
        distanceFromSourceKm: 290,
        batteryLevel: 97,
        signalStrength: 'Excellent',
        lastCommunication: '2 mins ago',
        status: 'Online',
        readings: {
          pH: 7.7,
          turbidityNtu: 5.1,
          temperatureC: 23.5,
          dissolvedOxygenMgL: 8.6,
          electricalConductivityUsCm: 195,
          tdsMgL: 125,
          nitrateMgL: 0.9,
          phosphateMgL: 0.2,
          ammoniaMgL: 0.1,
          bodMgL: 1.5,
          codMgL: 7.0,
        }
      }
    ],
    rainfall: {
      annualAverageMm: 1300,
      highestMonth: 'August',
      lowestMonth: 'March',
      monthlyDistribution: [
        { month: 'Jan', rainfallMm: 12 },
        { month: 'Feb', rainfallMm: 15 },
        { month: 'Mar', rainfallMm: 10 },
        { month: 'Apr', rainfallMm: 8 },
        { month: 'May', rainfallMm: 20 },
        { month: 'Jun', rainfallMm: 190 },
        { month: 'Jul', rainfallMm: 390 },
        { month: 'Aug', rainfallMm: 420 },
        { month: 'Sep', rainfallMm: 190 },
        { month: 'Oct', rainfallMm: 35 },
        { month: 'Nov', rainfallMm: 10 },
        { month: 'Dec', rainfallMm: 10 },
      ],
      historicalTrend: 'Heavy monsoon run-off captured efficiently by cascading mega dam networks.',
    }
  },
  tapi: {
    id: 'tapi',
    name: 'Tapi River',
    source: 'Multai, Betul District, Madhya Pradesh',
    basin: 'Tapi Basin',
    lengthKm: 724,
    tributaries: ['Purna', 'Girna', 'Panzara', 'Bori'],
    path: [
      { lat: 21.7600, lng: 78.2500 },
      { lat: 21.1702, lng: 72.8311 }, // Surat
      { lat: 21.0500, lng: 72.7000 }, // Gulf of Khambhat
    ],
    towns: [
      {
        id: 't-town-1',
        name: 'Surat',
        population: 4578000,
        coordinates: { lat: 21.1702, lng: 72.8311 },
        distanceFromSourceKm: 700,
        waterUsage: 'Textile processing, diamond polish discharge, municipal supply',
        drinkingWaterDependency: 'High',
        riskLevel: 'High',
        statusMessage: 'High industrial effluent load from textile dye units.',
      }
    ],
    industries: [
      {
        id: 't-ind-1',
        name: 'Surat Textile Dyeing & Processing Cluster',
        category: 'Textile',
        coordinates: { lat: 21.2000, lng: 72.8500 },
        distanceFromRiverKm: 0.5,
        potentialPollutants: ['Azo dyes', 'High COD', 'Surfactants', 'Chlorine'],
        dischargeInfo: 'Common Effluent Treatment Plant (CETP) capacity upgrade underway',
        riskLevel: 'High',
        verifiedDischarge: true,
        affectedTowns: ['Surat', 'Sachin'],
      }
    ],
    dams: [
      {
        id: 't-dam-1',
        name: 'Ukai Dam',
        coordinates: { lat: 21.2500, lng: 73.5800 },
        capacityBcm: 7.41,
        currentWaterLevelMeters: 102.5,
        dischargeCusecs: 8500,
        status: 'Normal',
      }
    ],
    sensors: [
      {
        id: 't-sensor-1',
        name: 'Tapi Station - Surat Weir',
        coordinates: { lat: 21.1900, lng: 72.8100 },
        distanceFromSourceKm: 695,
        batteryLevel: 89,
        signalStrength: 'Good',
        lastCommunication: '5 mins ago',
        status: 'Warning',
        readings: {
          pH: 8.3,
          turbidityNtu: 28.0,
          temperatureC: 29.2,
          dissolvedOxygenMgL: 4.2,
          electricalConductivityUsCm: 680,
          tdsMgL: 450,
          nitrateMgL: 8.9,
          phosphateMgL: 3.4,
          ammoniaMgL: 3.1,
          bodMgL: 22.0,
          codMgL: 95.0,
        }
      }
    ],
    rainfall: {
      annualAverageMm: 900,
      highestMonth: 'August',
      lowestMonth: 'February',
      monthlyDistribution: [
        { month: 'Jan', rainfallMm: 5 },
        { month: 'Feb', rainfallMm: 4 },
        { month: 'Mar', rainfallMm: 6 },
        { month: 'Apr', rainfallMm: 5 },
        { month: 'May', rainfallMm: 15 },
        { month: 'Jun', rainfallMm: 140 },
        { month: 'Jul', rainfallMm: 290 },
        { month: 'Aug', rainfallMm: 310 },
        { month: 'Sep', rainfallMm: 110 },
        { month: 'Oct', rainfallMm: 20 },
        { month: 'Nov', rainfallMm: 5 },
        { month: 'Dec', rainfallMm: 5 },
      ],
      historicalTrend: 'Flash flood vulnerability during intense cyclonic depressions in the Arabian sea.',
    }
  },
  mahanadi: {
    id: 'mahanadi',
    name: 'Mahanadi River',
    source: 'Sihawa, Dhamtari, Chhattisgarh',
    basin: 'Mahanadi Basin',
    lengthKm: 858,
    tributaries: ['Ib', 'Tel', 'Hasdeo', 'Jonk'],
    path: [
      { lat: 20.2500, lng: 81.9800 },
      { lat: 21.4600, lng: 83.8800 }, // Hirakud
      { lat: 20.4625, lng: 85.8828 }, // Cuttack
      { lat: 20.2600, lng: 86.6800 }, // Paradip delta
    ],
    towns: [
      {
        id: 'm-town-1',
        name: 'Cuttack',
        population: 650000,
        coordinates: { lat: 20.4625, lng: 85.8828 },
        distanceFromSourceKm: 780,
        waterUsage: 'Silver filigree craft, municipal supply, irrigation',
        drinkingWaterDependency: 'High',
        riskLevel: 'Safe',
        statusMessage: 'Adequate flow maintained by Hirakud Dam releases.',
      }
    ],
    industries: [
      {
        id: 'm-ind-1',
        name: 'Jharsuguda Aluminium & Thermal Industrial Complex',
        category: 'Mining',
        coordinates: { lat: 21.8500, lng: 84.0200 },
        distanceFromRiverKm: 2.0,
        potentialPollutants: ['Fluorides', 'Heavy metals', 'Thermal effluent', 'Sulfates'],
        dischargeInfo: 'Strict continuous emission and effluent monitoring',
        riskLevel: 'Moderate',
        verifiedDischarge: false,
        affectedTowns: ['Jharsuguda', 'Sambalpur'],
      }
    ],
    dams: [
      {
        id: 'm-dam-1',
        name: 'Hirakud Dam',
        coordinates: { lat: 21.5700, lng: 83.8700 },
        capacityBcm: 5.81,
        currentWaterLevelMeters: 188.4,
        dischargeCusecs: 22000,
        status: 'Normal',
      }
    ],
    sensors: [
      {
        id: 'm-sensor-1',
        name: 'Mahanadi Station - Cuttack Jobra Barrage',
        coordinates: { lat: 20.4800, lng: 85.8900 },
        distanceFromSourceKm: 785,
        batteryLevel: 93,
        signalStrength: 'Excellent',
        lastCommunication: '1 min ago',
        status: 'Online',
        readings: {
          pH: 7.4,
          turbidityNtu: 11.0,
          temperatureC: 26.8,
          dissolvedOxygenMgL: 8.1,
          electricalConductivityUsCm: 220,
          tdsMgL: 145,
          nitrateMgL: 1.6,
          phosphateMgL: 0.4,
          ammoniaMgL: 0.2,
          bodMgL: 2.1,
          codMgL: 9.5,
        }
      }
    ],
    rainfall: {
      annualAverageMm: 1420,
      highestMonth: 'August',
      lowestMonth: 'December',
      monthlyDistribution: [
        { month: 'Jan', rainfallMm: 12 },
        { month: 'Feb', rainfallMm: 22 },
        { month: 'Mar', rainfallMm: 25 },
        { month: 'Apr', rainfallMm: 35 },
        { month: 'May', rainfallMm: 65 },
        { month: 'Jun', rainfallMm: 220 },
        { month: 'Jul', rainfallMm: 410 },
        { month: 'Aug', rainfallMm: 440 },
        { month: 'Sep', rainfallMm: 250 },
        { month: 'Oct', rainfallMm: 90 },
        { month: 'Nov', rainfallMm: 25 },
        { month: 'Dec', rainfallMm: 8 },
      ],
      historicalTrend: 'Heavy monsoon rainfall frequently triggers deltaic flooding in coastal Odisha.',
    }
  }
};
