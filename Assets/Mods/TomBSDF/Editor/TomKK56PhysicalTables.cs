#if UNITY_EDITOR
using System;
using System.IO;
using System.Runtime.InteropServices;
using UnityEditor;
using UnityEngine;
using Object = UnityEngine.Object;

namespace TomKK56.Editor
{
    // ToggleUI in 2019 does not synthesize a shader keyword. The original
    // 5.6 Toggle drawer does; it would consume one global keyword per option.
    public sealed class MaterialToggleUIDrawer : MaterialPropertyDrawer
    {
        public override void OnGUI(Rect rect, MaterialProperty prop, GUIContent label, MaterialEditor editor)
        {
            var mixed = EditorGUI.showMixedValue;
            try {
                EditorGUI.showMixedValue = prop.hasMixedValue;
                EditorGUI.BeginChangeCheck();
                bool value = EditorGUI.Toggle(rect, label, prop.floatValue >= .5f);
                if (EditorGUI.EndChangeCheck()) prop.floatValue = value ? 1f : 0f;
            }
            finally { EditorGUI.showMixedValue = mixed; }
        }
    }

    public sealed class TomKK56PhysicalTables : ScriptableObject
    {
        static TomKK56PhysicalTables owner;
        public static readonly string[] Names = {
            "TomBSDFEnergyV1", "TomBSDFAnisotropyEnergyV1", "TomBSDFFilmEnergyV1", "TomBSDFRectLTCV1"
        };
        static readonly string[] Files = { "Energy", "AnisoEnergy", "FilmEnergy", "RectLTC" };
        static readonly string[] Slots = {
            "_TomBSDFEnergyLUT", "_TomBSDFAnisoEnergyLUT", "_TomBSDFFilmEnergyLUT", "_TomBSDFRectLTC"
        };
        static readonly int[] Widths = {65,65,65,128}, Heights = {65,33,17,64}, Depths = {1,1089,1224,1};
        static readonly Texture[] tables = new Texture[4], prior = new Texture[4];

        public static Texture Read(string directory, int index)
        {
            string file = Path.Combine(directory, Files[index]+".bin");
            byte[] raw = File.ReadAllBytes(file);
            int w=Widths[index], h=Heights[index], d=Depths[index];
            if (raw.Length!=w*h*d*16) throw new InvalidDataException(file);
            Texture texture;
            if (d==1) {
                var t = new Texture2D(w,h,TextureFormat.RGBAFloat,false,true);
                t.LoadRawTextureData(raw);
                t.Apply(false,true);
                texture=t;
            } else {
                var data=new Color[w*h*d];
                var pin=GCHandle.Alloc(data,GCHandleType.Pinned);
                try { Marshal.Copy(raw,0,pin.AddrOfPinnedObject(),raw.Length); }
                finally { pin.Free(); }
                var t=new Texture3D(w,h,d,index==2?TextureFormat.RGBAHalf:TextureFormat.RGBAFloat,false);
                t.SetPixels(data);
                t.Apply(false,true);
                texture=t;
            }
            texture.name=Names[index];
            texture.wrapMode=TextureWrapMode.Clamp;
            texture.filterMode=FilterMode.Bilinear;
            texture.anisoLevel=0;
            return texture;
        }

        [MenuItem("Tools/Tom KK/BSDF/Bind Physical Tables for Preview")]
        static void Load()
        {
            Unload();
            try {
                for (int i=0; i<tables.Length; ++i) {
                    tables[i]=Read("Source/TomKK56/Inputs/LUT",i);
                    tables[i].hideFlags=HideFlags.HideAndDontSave;
                    prior[i]=Shader.GetGlobalTexture(Slots[i]);
                    Shader.SetGlobalTexture(Slots[i],tables[i]);
                }
                owner = CreateInstance<TomKK56PhysicalTables>();
                owner.hideFlags = HideFlags.HideAndDontSave;
                SceneView.RepaintAll();
                Debug.Log("Tom KK: preview tables bound. Active color space: "+QualitySettings.activeColorSpace+"; KK player: Linear.");
            }
            catch { Unload(); throw; }
        }

        [MenuItem("Tools/Tom KK/BSDF/Release Preview Tables")]
        static void Unload()
        {
            if (owner) Object.DestroyImmediate(owner);
            owner=null;
            Release();
        }

        void OnDisable() { if (this==owner) Release(); }

        static void Release()
        {
            for (int i=0; i<tables.Length; ++i) {
                if (tables[i]) {
                    if (Shader.GetGlobalTexture(Slots[i])==tables[i]) Shader.SetGlobalTexture(Slots[i],prior[i]);
                    Object.DestroyImmediate(tables[i]);
                    tables[i]=null;
                }
                prior[i]=null;
            }
        }
    }
}
#endif
