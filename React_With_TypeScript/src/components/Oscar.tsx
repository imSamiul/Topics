import React from 'react';

type PropsOscar = {
  children: React.ReactNode;
};

function Oscar(props: PropsOscar) {
  return <div>{props.children}</div>;
}

export default Oscar;
