import { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { POPULAR_CITIES, getAreasForCity } from '@/lib/cities';

interface LocationSelectorProps {
    city: string;
    area: string;
    onCityChange: (city: string) => void;
    onAreaChange: (area: string) => void;
    className?: string;
}

export function LocationSelector({
    city,
    area,
    onCityChange,
    onAreaChange,
    className = '',
}: LocationSelectorProps) {
    const [areas, setAreas] = useState<string[]>([]);

    useEffect(() => {
        if (city) {
            const cityAreas = getAreasForCity(city);
            setAreas(cityAreas);
            // Reset area if it's not in the new city's areas
            if (area && !cityAreas.includes(area)) {
                onAreaChange('');
            }
        } else {
            setAreas([]);
            onAreaChange('');
        }
    }, [city]);

    return (
        <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
            {/* City Selector */}
            <div className="flex-1">
                <Select value={city} onValueChange={onCityChange}>
                    <SelectTrigger className="rounded-xl border-primary/20 h-12">
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-primary" />
                            <SelectValue placeholder="Select City" />
                        </div>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                        <SelectItem value="all" className="cursor-pointer">
                            All Cities
                        </SelectItem>
                        {POPULAR_CITIES.map((cityName) => (
                            <SelectItem key={cityName} value={cityName} className="cursor-pointer">
                                {cityName}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Area Selector */}
            {city && city !== 'all' && (
                <div className="flex-1">
                    <Select value={area} onValueChange={onAreaChange}>
                        <SelectTrigger className="rounded-xl border-primary/20 h-12">
                            <SelectValue placeholder="Select Area" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl max-h-[300px]">
                            <SelectItem value="all" className="cursor-pointer">
                                All Areas
                            </SelectItem>
                            {areas.map((areaName) => (
                                <SelectItem key={areaName} value={areaName} className="cursor-pointer">
                                    {areaName}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            )}
        </div>
    );
}
