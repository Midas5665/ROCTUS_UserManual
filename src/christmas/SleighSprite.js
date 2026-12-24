import React from 'react';

const INK = '#090f0b';

const REINDEER = [
  {ox: 52, rudolph: false},
  {ox: 84, rudolph: true},
];

function Rect({x, y, width, height, fill, className}) {
  return <rect x={x} y={y} width={width} height={height} fill={fill} className={className} />;
}

function Reindeer({ox, rudolph, step}) {
  const deerStep = rudolph ? step : step === 0 ? 1 : 0;
  return (
    <g>
      <Rect x={ox + 16} y={6} width={2} height={5} fill={INK} />
      <Rect x={ox + 18} y={7} width={3} height={2} fill={INK} />
      <Rect x={ox + 20} y={5} width={2} height={6} fill={INK} />
      <Rect x={ox + 22} y={7} width={3} height={2} fill={INK} />
      <Rect x={ox + 17} y={7} width={1} height={4} fill="#d9a473" />
      <Rect x={ox + 18} y={8} width={2} height={1} fill="#d9a473" />
      <Rect x={ox + 21} y={6} width={1} height={5} fill="#d9a473" />
      <Rect x={ox + 22} y={8} width={2} height={1} fill="#d9a473" />

      <Rect x={ox + 1} y={16} width={4} height={4} fill={INK} />
      <Rect x={ox + 2} y={17} width={2} height={2} fill="#f6f8f5" />

      <Rect x={ox + 3} y={17} width={16} height={9} fill={INK} />
      <Rect x={ox + 4} y={18} width={14} height={7} fill="#9c6238" />
      <Rect x={ox + 5} y={18} width={11} height={2} fill="#c48755" />
      <Rect x={ox + 5} y={23} width={11} height={2} fill="#734423" />

      <Rect x={ox + 15} y={12} width={9} height={8} fill={INK} />
      <Rect x={ox + 22} y={13} width={6} height={6} fill={INK} />
      <Rect x={ox + 16} y={13} width={7} height={6} fill="#9c6238" />
      <Rect x={ox + 22} y={14} width={5} height={4} fill="#b67848" />
      <Rect x={ox + 14} y={12} width={3} height={2} fill={INK} />
      <Rect x={ox + 15} y={13} width={1} height={1} fill="#c48755" />
      <Rect x={ox + 20} y={13} width={2} height={2} fill="#ffffff" />
      <Rect x={ox + 21} y={14} width={1} height={1} fill={INK} />

      {rudolph ? (
        <>
          <Rect
            x={ox + 27}
            y={14}
            width={3}
            height={3}
            fill="#ff4d4d"
            className="christmas-rudolph-nose"
          />
          <Rect x={ox + 28} y={14} width={1} height={1} fill="#ffd0d0" />
        </>
      ) : (
        <Rect x={ox + 27} y={14} width={2} height={2} fill={INK} />
      )}

      <Rect x={ox + 15} y={17} width={5} height={3} fill="#d93838" />
      <Rect x={ox + 18} y={19} width={2} height={2} fill="#ecc054" />

      {deerStep === 0 ? (
        <>
          <Rect x={ox + 1} y={25} width={5} height={4} fill={INK} />
          <Rect x={ox + 2} y={26} width={3} height={2} fill="#734423" />
          <Rect x={ox + 0} y={28} width={3} height={3} fill={INK} />
          <Rect x={ox + 5} y={25} width={4} height={5} fill={INK} />
          <Rect x={ox + 6} y={26} width={2} height={3} fill="#9c6238" />
          <Rect x={ox + 16} y={24} width={5} height={5} fill={INK} />
          <Rect x={ox + 17} y={25} width={3} height={3} fill="#9c6238" />
          <Rect x={ox + 20} y={23} width={4} height={4} fill={INK} />
          <Rect x={ox + 21} y={24} width={2} height={2} fill="#c48755" />
        </>
      ) : (
        <>
          <Rect x={ox + 4} y={25} width={4} height={6} fill={INK} />
          <Rect x={ox + 5} y={26} width={2} height={4} fill="#734423" />
          <Rect x={ox + 8} y={25} width={4} height={5} fill={INK} />
          <Rect x={ox + 9} y={26} width={2} height={3} fill="#9c6238" />
          <Rect x={ox + 13} y={25} width={4} height={6} fill={INK} />
          <Rect x={ox + 14} y={26} width={2} height={4} fill="#9c6238" />
          <Rect x={ox + 17} y={25} width={4} height={5} fill={INK} />
          <Rect x={ox + 18} y={26} width={2} height={3} fill="#c48755" />
        </>
      )}
    </g>
  );
}

export default function SleighSprite({step = 0, width = 236}) {
  const height = Math.round((width * 36) / 118);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 118 36"
      shapeRendering="crispEdges"
      aria-hidden="true">
      <Rect x={5} y={31} width={39} height={4} fill={INK} />
      <Rect x={42} y={28} width={5} height={6} fill={INK} />
      <Rect x={44} y={26} width={4} height={4} fill={INK} />
      <Rect x={13} y={28} width={4} height={4} fill={INK} />
      <Rect x={32} y={28} width={4} height={4} fill={INK} />
      <Rect x={6} y={32} width={37} height={2} fill="#ecc054" />
      <Rect x={43} y={29} width={3} height={4} fill="#ecc054" />
      <Rect x={45} y={27} width={2} height={2} fill="#f7dfa0" />
      <Rect x={14} y={28} width={2} height={4} fill="#ecc054" />
      <Rect x={33} y={28} width={2} height={4} fill="#ecc054" />

      <Rect x={10} y={9} width={6} height={6} fill={INK} />
      <Rect x={11} y={10} width={4} height={4} fill="#3fb96b" />
      <Rect x={12} y={10} width={2} height={4} fill="#ecc054" />
      <Rect x={11} y={8} width={2} height={1} fill="#ecc054" />
      <Rect x={15} y={11} width={6} height={6} fill={INK} />
      <Rect x={16} y={12} width={4} height={4} fill="#56cbe0" />
      <Rect x={17} y={12} width={2} height={4} fill="#d93838" />
      <Rect x={7} y={13} width={15} height={8} fill={INK} />
      <Rect x={8} y={14} width={13} height={6} fill="#8c5630" />
      <Rect x={9} y={14} width={5} height={2} fill="#b67848" />

      <Rect x={26} y={2} width={6} height={2} fill={INK} />
      <Rect x={24} y={4} width={9} height={2} fill={INK} />
      <Rect x={23} y={6} width={11} height={3} fill={INK} />
      <Rect x={27} y={3} width={4} height={1} fill="#d93838" />
      <Rect x={25} y={4} width={7} height={2} fill="#d93838" />
      <Rect x={23} y={4} width={2} height={2} fill="#f6f8f5" />
      <Rect x={24} y={6} width={9} height={2} fill="#f6f8f5" />
      <Rect x={19} y={15} width={7} height={3} fill={INK} />
      <Rect x={20} y={16} width={5} height={1} fill="#d93838" />
      <Rect x={22} y={16} width={1} height={1} fill="#ecc054" />
      <Rect x={25} y={8} width={10} height={8} fill={INK} />
      <Rect x={33} y={11} width={5} height={5} fill={INK} />
      <Rect x={26} y={11} width={11} height={4} fill="#6dd258" />
      <Rect x={27} y={9} width={3} height={3} fill="#ffffff" />
      <Rect x={31} y={10} width={3} height={3} fill="#ffffff" />
      <Rect x={29} y={10} width={1} height={2} fill={INK} />
      <Rect x={33} y={11} width={1} height={2} fill={INK} />
      <Rect x={25} y={15} width={11} height={6} fill={INK} />
      <Rect x={26} y={16} width={9} height={4} fill="#6dd258" />
      <Rect x={28} y={18} width={5} height={2} fill="#c5f9b1" />
      <Rect x={35} y={17} width={4} height={3} fill={INK} />
      <Rect x={36} y={18} width={2} height={1} fill="#6dd258" />

      <Rect x={4} y={15} width={7} height={12} fill={INK} />
      <Rect x={7} y={19} width={35} height={10} fill={INK} />
      <Rect x={37} y={17} width={7} height={11} fill={INK} />
      <Rect x={5} y={16} width={5} height={10} fill="#d93838" />
      <Rect x={8} y={20} width={33} height={8} fill="#d93838" />
      <Rect x={38} y={18} width={5} height={9} fill="#d93838" />
      <Rect x={8} y={26} width={33} height={2} fill="#a52222" />
      <Rect x={5} y={16} width={5} height={1} fill="#ecc054" />
      <Rect x={9} y={20} width={30} height={1} fill="#ecc054" />
      <Rect x={38} y={18} width={5} height={1} fill="#ecc054" />
      <Rect x={22} y={23} width={6} height={2} fill="#ecc054" />

      <Rect x={39} y={18} width={8} height={1} fill="#ecc054" />
      <Rect x={47} y={19} width={12} height={1} fill="#ecc054" />
      <Rect x={59} y={18} width={10} height={1} fill="#ecc054" />
      <Rect x={70} y={18} width={14} height={1} fill="#ecc054" />
      <Rect x={84} y={17} width={17} height={1} fill="#ecc054" />

      {REINDEER.map((deer) => (
        <Reindeer key={deer.ox} ox={deer.ox} rudolph={deer.rudolph} step={step} />
      ))}
    </svg>
  );
}
