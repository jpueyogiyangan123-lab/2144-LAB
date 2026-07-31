import mechanicalKeyboard from '../assets/products/mechanical-keyboard.webp';
import compactWirelessKeyboard from '../assets/products/compact-wireless-keyboard.webp';
import ergonomicMouse from '../assets/products/ergonomic-mouse.webp';
import rgbMouse from '../assets/products/rgb-mouse.webp';
import noiseCancellingHeadphones from '../assets/products/noise-cancelling-headphones.webp';
import wiredEarbuds from '../assets/products/wired-earbuds.webp';
import monitor4k from '../assets/products/4k-monitor.webp';
import portableMonitor from '../assets/products/portable-monitor.webp';
import webcam1080p from '../assets/products/1080-webcam.jpg';
import webcam4k from '../assets/products/4k-webcam.webp';
import usbHub from '../assets/products/usb-hub.webp';
import laptopStand from '../assets/products/laptop-stand.webp';
import { Product } from '../types';

const products: Product[] = [
  {
    id: 'p1',
    name: 'Mechanical Keyboard',
    category: 'Keyboards',
    price: 89.99,
    image: mechanicalKeyboard,
    inStock: true,
  },
  {
    id: 'p2',
    name: 'Compact Wireless Keyboard',
    category: 'Keyboards',
    price: 49.5,
    image: compactWirelessKeyboard,
    inStock: true,
  },
  {
    id: 'p3',
    name: 'Ergonomic Wireless Mouse',
    category: 'Mice',
    price: 34.99,
    image: ergonomicMouse,
    inStock: true,
  },
  {
    id: 'p4',
    name: 'RGB Gaming Mouse',
    category: 'Mice',
    price: 44.0,
    image: rgbMouse,
    inStock: false,
  },
  {
    id: 'p5',
    name: 'Noise Cancelling Headphones',
    category: 'Headphones',
    price: 129.99,
    image: noiseCancellingHeadphones,
    inStock: true,
  },
  {
    id: 'p6',
    name: 'Wired Earbuds',
    category: 'Headphones',
    price: 14.99,
    image: wiredEarbuds,
    inStock: true,
  },
  {
    id: 'p7',
    name: '27" 4K Monitor',
    category: 'Monitors',
    price: 299.0,
    image: monitor4k,
    inStock: true,
  },
  {
    id: 'p8',
    name: 'Portable USB-C Monitor',
    category: 'Monitors',
    price: 159.5,
    image: portableMonitor,
    inStock: false,
  },
  {
    id: 'p9',
    name: '1080p Webcam',
    category: 'Webcams',
    price: 39.99,
    image: webcam1080p,
    inStock: true,
  },
  {
    id: 'p10',
    name: '4K Streaming Webcam',
    category: 'Webcams',
    price: 79.99,
    image: webcam4k,
    inStock: true,
  },
  {
    id: 'p11',
    name: 'USB-C Hub',
    category: 'Accessories',
    price: 24.99,
    image: usbHub,
    inStock: true,
  },
  {
    id: 'p12',
    name: 'Laptop Stand',
    category: 'Accessories',
    price: 19.99,
    image: laptopStand,
    inStock: true,
  },
];

export default products;
