

import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import PhoneMissedIcon from '@mui/icons-material/PhoneMissed';

const Navbar = ({value,handleChange}: any) => {

  return (
    <Tabs
      value={value}
      onChange={handleChange}
      aria-label="icon position tabs example"
    >
      <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="Control" />
       <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="Tools" />
        <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="Status" />
         <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="Info" />
    </Tabs>
  )
}

export default Navbar