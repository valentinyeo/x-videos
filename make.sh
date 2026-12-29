n=$1; cd "$(dirname "$0")"; rm -rf "f-$n"; pids=
for s in 0 240; do timeout 55 python3 render.py $n frames $s $((s+240)) & pids="$pids $!"; done
for p in $pids; do wait $p || exit 1; done
[ $(ls f-$n | wc -l) = 480 ] || exit 1
ffmpeg -y -loglevel error -r 30 -i f-$n/%04d.jpg -vf scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -threads 4 -preset medium -crf 17 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart $n.mp4
