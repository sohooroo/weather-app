
export const getOutfit=(temp)=>{
    if(temp>28) return '민소매, 반바지'
    if(temp>23) return '반팔, 얇은 긴팔'
    if(temp>17) return '가디건'
    if(temp>12) return '재킷, 바람막이'
    if(temp>5) return '코트, 점퍼'
    return '패딩, 목도리 필수!'
}