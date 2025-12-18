import { Routes } from '@nestjs/core';
import VideoModule from 'services/video';

export default <Routes>[
  {
    path: '/',
    children: [
      {
        path: '/',
        module: VideoModule,
      },
    ],
  },
];
