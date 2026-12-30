const { View } = require('react-native');

const animation = { duration: () => animation, withCallback: () => animation };

module.exports = {
  __esModule: true,
  default: { View },
  Easing: { elastic: () => (progress) => progress },
  FadeIn: animation,
  FadeInDown: animation,
  FadeOut: animation,
  Keyframe: function Keyframe() {
    return animation;
  },
  useReducedMotion: () => false,
};
