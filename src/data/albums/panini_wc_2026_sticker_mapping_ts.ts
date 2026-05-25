export interface StickerData {

    number: number;

    label: string;

    group: string;

    groupCode: string;

}

export const PANINI_STICKERS: StickerData[] = [];

/**
 * FWC INTRO
 */

/**
 * 00
 */
PANINI_STICKERS.push({

    number: 1,

    label: '00',

    group: 'FWC',

    groupCode: 'FWC'

});

/**
 * FWC 1-19
 */
for (let i = 2; i <= 20; i++) {

    PANINI_STICKERS.push({

        number: i,

        label: `FWC ${i - 1}`,

        group: 'FWC',

        groupCode: 'FWC'

    });

}

/**
 * ALL TEAMS
 */
const TEAMS = [

    { code: 'MEX', name: 'Mexico' },
    { code: 'RSA', name: 'South Africa' },
    { code: 'KOR', name: 'South Korea' },
    { code: 'CZE', name: 'Czech Republic' },

    { code: 'CAN', name: 'Canada' },
    { code: 'BIH', name: 'Bosnia & Herzegovina' },
    { code: 'QAT', name: 'Qatar' },
    { code: 'SUI', name: 'Switzerland' },

    { code: 'BRA', name: 'Brazil' },
    { code: 'MAR', name: 'Morocco' },
    { code: 'HAI', name: 'Haiti' },
    { code: 'SCO', name: 'Scotland' },

    { code: 'USA', name: 'United States' },
    { code: 'PAR', name: 'Paraguay' },
    { code: 'AUS', name: 'Australia' },
    { code: 'TUR', name: 'Türkiye' },

    { code: 'GER', name: 'Germany' },
    { code: 'CUW', name: 'Curaçao' },
    { code: 'CIV', name: 'Côte d’Ivoire' },
    { code: 'ECU', name: 'Ecuador' },

    { code: 'NED', name: 'Netherlands' },
    { code: 'JPN', name: 'Japan' },
    { code: 'SWE', name: 'Sweden' },
    { code: 'TUN', name: 'Tunisia' },

    { code: 'BEL', name: 'Belgium' },
    { code: 'EGY', name: 'Egypt' },
    { code: 'IRN', name: 'Iran' },
    { code: 'NZL', name: 'New Zealand' },

    { code: 'ESP', name: 'Spain' },
    { code: 'CPV', name: 'Cape Verde' },
    { code: 'KSA', name: 'Saudi Arabia' },
    { code: 'URU', name: 'Uruguay' },

    { code: 'FRA', name: 'France' },
    { code: 'SEN', name: 'Senegal' },
    { code: 'IRQ', name: 'Iraq' },
    { code: 'NOR', name: 'Norway' },

    { code: 'ARG', name: 'Argentina' },
    { code: 'ALG', name: 'Algeria' },
    { code: 'AUT', name: 'Austria' },
    { code: 'JOR', name: 'Jordan' },

    { code: 'POR', name: 'Portugal' },
    { code: 'COD', name: 'DR Congo' },
    { code: 'UZB', name: 'Uzbekistan' },
    { code: 'COL', name: 'Colombia' },

    { code: 'ENG', name: 'England' },
    { code: 'CRO', name: 'Croatia' },
    { code: 'GHA', name: 'Ghana' },
    { code: 'PAN', name: 'Panama' }

];

/**
 * AUTO GENERATE TEAM STICKERS
 */
let currentSticker = 21;

for (const team of TEAMS) {

    for (let i = 1; i <= 20; i++) {

        PANINI_STICKERS.push({

            number: currentSticker,

            label: `${team.code} ${i}`,

            group: team.name,

            groupCode: team.code

        });

        currentSticker++;

    }

}

/**
 * GET SINGLE STICKER
 */
export function getStickerData(
    stickerNumber: number
) {

    return PANINI_STICKERS.find(
        sticker =>
            sticker.number === stickerNumber
    );

}

/**
 * GET GROUPS
 */
export function getStickerGroups() {

    return [

        {
            code: 'FWC',
            name: 'FWC'
        },

        ...TEAMS.map(team => ({

            code: team.code,

            name: team.name

        }))

    ];

}



export const TEAM_FLAG_MAP: Record<string, string> = {
    MEX: 'mx',
    RSA: 'za',
    KOR: 'kr',
    CZE: 'cz',
    CAN: 'ca',
    BIH: 'ba',
    QAT: 'qa',
    SUI: 'ch',
    BRA: 'br',
    MAR: 'ma',
    HAI: 'ht',
    SCO: 'gb-sct',   // Scotland — poseban slučaj
    USA: 'us',
    PAR: 'py',
    AUS: 'au',
    TUR: 'tr',
    GER: 'de',
    CUW: 'cw',
    CIV: 'ci',
    ECU: 'ec',
    NED: 'nl',
    JPN: 'jp',
    SWE: 'se',
    TUN: 'tn',
    BEL: 'be',
    EGY: 'eg',
    IRN: 'ir',
    NZL: 'nz',
    ESP: 'es',
    CPV: 'cv',
    KSA: 'sa',
    URU: 'uy',
    FRA: 'fr',
    SEN: 'sn',
    IRQ: 'iq',
    NOR: 'no',
    ARG: 'ar',
    ALG: 'dz',
    AUT: 'at',
    JOR: 'jo',
    POR: 'pt',
    COD: 'cd',
    UZB: 'uz',
    COL: 'co',
    ENG: 'gb-eng',   // England — poseban slučaj
    CRO: 'hr',
    GHA: 'gh',
    PAN: 'pa'
};

export function getFlagUrl(teamCode: string): string {
    const iso = TEAM_FLAG_MAP[teamCode];
    if (!iso) return '';
    return `https://flagcdn.com/24x18/${iso}.png`;
}


export function getStickerLabelMap(): Record<number, string> {
    const map: Record<number, string> = {};
    PANINI_STICKERS.forEach(s => {
        map[s.number] = s.label;
    });
    return map;
}