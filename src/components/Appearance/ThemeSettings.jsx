import React, { memo } from 'react';
import { Palette, Paintbrush, Zap } from 'lucide-react';
import { THEMES } from '../../data/constants';
import { getContrastTextColor, isLightColor } from '../../utils/colorUtils';

const ThemeSettings = memo(({ theme, setTheme }) => {
    const applyPreset = (t) => {
        const bgIsLight = isLightColor(t.bg);
        const btnBg = t.accentColor || (bgIsLight ? '#0f172a' : '#ffffff');
        const solidBtnText = getContrastTextColor(btnBg);
        const defaultText = t.color || (bgIsLight ? '#0f172a' : '#ffffff');

        setTheme({
            ...theme,
            ...t,
            wallpaperStyle: 'fill',
            pageColorType: 'solid',
            titleColorType: 'solid',
            pageColor: defaultText,
            titleColor: defaultText,
            btnColorType: 'solid',
            btnColor: btnBg,
            btnTextColorType: 'solid',
            btnTextColor: t.btnStyle === 'solid' ? solidBtnText : defaultText,
            footerBtnStyle: t.btnStyle,
            footerBtnColorType: 'solid',
            footerBtnColor: btnBg,
            footerBtnTextColorType: 'solid',
            footerBtnTextColor: t.btnStyle === 'solid' ? solidBtnText : defaultText,
        });
    };

    return (
        <div className="flex flex-col gap-10">
            <div className="flex items-center gap-4 px-1">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shadow-xl shadow-orange-500/5">
                    <Palette size={24} className="text-orange-400" />
                </div>
                <div className="flex flex-col">
                    <h2 className="text-xl font-bold text-white tracking-tight">Themes</h2>
                    <p className="text-[10px] text-white/55 font-black uppercase tracking-[0.2em]">Select a visual preset</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {THEMES.map(t => {
                    const cardIsLight = isLightColor(t.bg);
                    return (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => applyPreset(t)}
                            className="flex flex-col items-center gap-4 group relative"
                        >
                            <div
                                className={`w-full aspect-4/5 rounded-[2rem] border-2 p-4 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500 ${theme.id === t.id ? 'border-orange-500/60 shadow-2xl shadow-orange-500/15' : 'border-white/10 group-hover:border-white/25 group-hover:scale-[1.02]'}`}
                                style={{
                                    background: t.id === 'custom' ? 'rgba(255,255,255,0.03)' : t.bg,
                                    backgroundImage: (t.id !== 'custom' && t.bg && t.bg.includes('gradient')) ? t.bg : undefined
                                }}
                            >
                                {t.id === 'custom' ? (
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                            <Paintbrush size={24} className="text-white/70" />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Create Custom</span>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center w-full gap-4">
                                        <span className="text-3xl font-black mb-2 filter drop-shadow-sm" style={{ color: t.color }}>Aa</span>
                                        <div className={`w-full flex flex-col gap-2 p-2.5 rounded-xl border backdrop-blur-sm ${cardIsLight ? 'bg-black/8 border-black/10' : 'bg-black/25 border-white/10'}`}>
                                            <div
                                                className="w-full h-4 rounded-lg shadow-sm"
                                                style={{
                                                    backgroundColor: t.btnStyle === 'outline' ? 'transparent' : (t.accentColor || '#ffffff'),
                                                    border: t.btnStyle === 'outline' ? `1.5px solid ${t.color}` : (cardIsLight ? '1px solid rgba(0,0,0,0.08)' : 'none')
                                                }}
                                            />
                                            <div className={`w-2/3 h-1.5 rounded-full ${cardIsLight ? 'bg-black/20' : 'bg-white/20'}`} />
                                            <div className={`w-1/2 h-1.5 rounded-full ${cardIsLight ? 'bg-black/15' : 'bg-white/15'}`} />
                                        </div>
                                    </div>
                                )}

                                {theme.id === t.id && (
                                    <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-orange-500 border border-orange-400 flex items-center justify-center shadow-lg shadow-orange-500/50 scale-110 active:scale-95 transition-transform">
                                        <Zap size={12} className="text-white fill-white" />
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-linear-to-t from-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            </div>
                            <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${theme.id === t.id ? 'text-orange-400' : 'text-white/60 group-hover:text-white'}`}>{t.name}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
});

export default ThemeSettings;
