/* eslint-disable */

/**
 * A mcmeta file for an animated texture for a Minecraft resource pack config schema
 */
export type MinecraftResourcePackTextureMcmeta =
  | {
      /**
       * Animation
       */
      animation: {
        /**
         * @default false
         */
        interpolate?: boolean;
        width?: number;
        height?: number;
        /**
         * @default 1
         */
        frametime?: number;
        frames?: (
          | number
          | {
              index?: number;
              time?: number;
              [k: string]: unknown | undefined;
            }
        )[];
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    }
  | {
      fusion: FusionTextureProperties;
      [k: string]: unknown | undefined;
    };
/**
 * Properties for Fusion's texture types
 * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types
 */
export type FusionTextureProperties = (
  | {
      type: 'connecting';
      /**
       * @default "full"
       */
      layout?: ConnectingTextureFormat;
      /**
       * @default "opaque"
       */
      render_type?: RenderType;
    }
  | {
      type: 'scrolling';
      /**
       * Height of the frame
       * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types#scrolling-textures
       *
       * @default 16
       */
      frame_height?: number;
      /**
       * Width of the frame
       * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types#scrolling-textures
       *
       * @default 16
       */
      frame_width?: number;
      /**
       * Frame Duration
       *
       * Duration each frame is displayed for in ticks, 1 second = 20 ticks
       * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types#scrolling-textures
       *
       * @default 10
       */
      frame_time?: number;
      /**
       * @default "top_left"
       */
      from?: FrameStartPosition;
      /**
       * Loop Pause Duration
       *
       * Pause duration between loops in ticks, 1 second = 20 ticks
       * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types#scrolling-textures
       *
       * @default 0
       */
      loop_pause?: number;
      /**
       * @default "reset"
       */
      loop_type?: LoopType;
      /**
       * @default "bottom_left"
       */
      to?: FrameEndPosition;
    }
) & {
  type: TextureType;
  [k: string]: unknown | undefined;
};
/**
 * The format of the connecting texture
 * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types#connecting-textures
 */
export type ConnectingTextureFormat = 'compact' | 'full' | 'horizontal' | 'simple' | 'vertical';
/**
 * Specifies the render type to be used when drawing this texture
 * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types#render-type-overwrites
 */
export type RenderType = 'cutout' | 'opaque' | 'translucent';
/**
 * Where the frame starts
 * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types#scrolling-textures
 */
export type FrameStartPosition = 'bottom_left' | 'bottom_right' | 'top_left' | 'top_right';
/**
 * Loop type, 'reset' restarts from the start position, 'reverse' displays the frames in reverse order
 * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types#scrolling-textures
 */
export type LoopType = 'reset' | 'reverse';
/**
 * Where the frame ends
 * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types#scrolling-textures
 */
export type FrameEndPosition = 'bottom_left' | 'bottom_right' | 'top_left' | 'top_right';
/**
 * The type of the texture corresponding to the metadata file
 * https://github.com/SuperMartijn642/Fusion/wiki/Default-Texture-Types
 */
export type TextureType = 'connecting' | 'scrolling';
