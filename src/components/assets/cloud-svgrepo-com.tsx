import { SVGProps } from "react";
const GrayCloudSVG = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="95px"
    height="95px"
    viewBox="0 0 24 24"
    id="cloud"
    xmlns="http://www.w3.org/2000/svg"
    className="icon multi-color"
    fill="#000000"
    {...props}
  >
    <g id="SVGRepo_bgCarrier" strokeWidth={0} />
    <g
      id="SVGRepo_tracerCarrier"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <g id="SVGRepo_iconCarrier">
      <title
        style={{
          strokeWidth: 2,
        }}
      >
        {"cloud"}
      </title>
      <path
        id="tertiary-fill"
        d="M20.7,14.5A4,4,0,0,1,17,17H6a3,3,0,0,1-2.6-1.5,3,3,0,0,1,3.68-1.29,5,5,0,0,1,9-2.09A4.08,4.08,0,0,1,17,12,4,4,0,0,1,20.7,14.5Z"
        style={{
          fill: "#b7b7b7",
          strokeWidth: 2,
        }}
      />
      <path
        id="primary-stroke"
        d="M21,13a3.76,3.76,0,0,1-.3,1.5A4,4,0,0,1,17,17H6a3,3,0,1,1,1.08-5.79,5,5,0,0,1,9-2.09A4.08,4.08,0,0,1,17,9,4,4,0,0,1,21,13Z"
        style={{
          fill: "none",
          stroke: "#000000",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          strokeWidth: 2,
        }}
      />
    </g>
  </svg>
);
export default GrayCloudSVG;
