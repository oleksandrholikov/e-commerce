import React, {useContext, useMemo, useState} from 'react';
import { EmballerContext } from '@hooks/EmballerContext';
import { AuthContext } from '@hooks/useContext';

export default function EmballerSelect ({emballerPrice, setEmballerPrice}){
    const {emballer, loading} = useContext(EmballerContext);
    const {user} = useContext(AuthContext);
    const [selectedId, setSelectedId]= useState("");

    const now = new Date();
    const nowDay = now.getDate();
    const nowMonth = now.getMonth();

    const isInPeriod = (start, end) =>{
        const startDay = start.getDate();
        const startMonth = start.getMonth();
        const endDay = end.getDate();
        const endMonth = end.getMonth();

        if(startMonth === endMonth){
            return nowMonth === startMonth && nowDay >= startDay && nowDay <= endDay;
        }else {
            const inFirstRange =
                (nowMonth === startMonth && nowDay >= startDay) || nowMonth > startMonth;
            const inSecondRange =
                (nowMonth === endMonth && nowDay <= endDay) || nowMonth < endMonth;
            return inFirstRange || inSecondRange;
        };
    }
    
    const availableWraps = useMemo(() => {
        return emballer.filter((w) => {
        if (!w.available) return false;

        if (w.start_date && w.end_date) {
            const start = new Date(w.start_date);
            const end = new Date(w.end_date);
            if (!isInPeriod(start, end)) return false;
        }

        if (w.name.toLowerCase().includes("anniversaire") && user?.birthday) {
            const birthday = new Date(user.birthday);
            if (!(birthday.getDate() === nowDay && birthday.getMonth() === nowMonth)) {
            return false;
            }
        }

        // if (w.limit_price && totalPrice < w.limit_price) return false;

        return true;
        });
    }, [emballer, user, nowDay, nowMonth]);

    const handleSelect = (e) => {
        const id = e.target.value;
        setSelectedId(id);

        if (id === "") {
            setEmballerPrice(0); //vivi
            // onPriceChange?.({ price: totalPrice, wrapId: "" });
            return;
        }

        const wrap = availableWraps.find((w) => String(w.id) === id);
        if (wrap) {
        // const newPricpassword_resete = totalPrice + (wrap.price ?? 0);
        
        // onPriceChange?.({ price: newPrice, id: wrap.id });
            setEmballerPrice(parseFloat(wrap.price) || 0);
        }
    };

    if (loading) return <p>Chargement...</p>;

    return (
        <div className="p-3">
        <i className="fa-solid fa-gift indent-3">&nbsp;</i>
        <label htmlFor="wrapSelect" className='font-medium inline-block w-fit indent-4'>
            Emballage cadeau:
        </label> <br />
        <select id="wrapSelect" 
        className='w-full p-2 mt-[2px] bg-[#faf8ff] rounded-xl 
                focus:outline-none focus:ring-2 focus:ring-[#FF8614]'
        onChange={handleSelect} value={selectedId}>
            <option value="" >Sans emballage</option>            
            {availableWraps.map((w) => (
            <option key={w.id} value={w.id}>
                {w.name} {w.price ? `(+${w.price}€)` : "(gratuit)"}
            </option>
            ))}
        </select>
        </div>
    );
    

}