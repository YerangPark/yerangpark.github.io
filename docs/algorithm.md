# 알고리즘

<NoteList topic="algorithm" />

## 문제 풀이 패턴 {#patterns}

| 패턴 | 언제 떠올리나 | 시간 복잡도 |
| --- | --- | --- |
| 투 포인터 | 정렬된 배열에서 두 수의 합, 구간 찾기 | O(n) |
| 슬라이딩 윈도우 | 연속된 부분 배열·문자열의 최대/최소 | O(n) |
| 이분 탐색 | 정렬된 데이터, "조건을 만족하는 최소값" | O(log n) |
| BFS | 최단 거리(가중치 없음), 레벨 순회 | O(V + E) |
| DFS / 백트래킹 | 모든 경우 탐색, 조합·순열 | 경우의 수에 비례 |
| 동적 계획법 | 겹치는 부분 문제 + 최적 부분 구조 | 상태 수 × 전이 비용 |

::: tip 문제 풀이 기록
푼 문제는 아래 "문제 풀이" 노트에 단락으로 남기고, 여기 표에서 `#boj-1149`처럼 링크를 걸어 두면 패턴별로 모아 볼 수 있어요.
:::

---

## 공부 노트 {#notes}

### 알고리즘 정리 {#algorithm-notes}

<p class="note-desc">정렬, 최단 경로, 최대공약수 등 문제 풀이에 쓰는 알고리즘 정리.</p>

#### 정렬 알고리즘 (선택, 버블, 삽입, 퀵 정렬) {#cpp-sorting-algorithms}

<!-- <p class="section-date">2020-11-17</p> -->

##### 1. 선택 정렬 ( O(n^2) )

: 배열을 차례대로 탐색하며 탐색하는 항 우측의 항 중 최솟값을 찾아서 위치 변경.

```cpp
int i=0;j=0,min=0,index=0,temp=0;
int array[10]={1, 10, 5, 8, 7, 6, 4, 3, 2, 9};
for(i=0;i<10;i++){
    min=9999;
    for(j=i;j<10;j++){
        if(min>array[j]){
            min=array[j];
            index=j;
        }
    }
    temp=array[i];
    array[i]=array[index];
    array[index]=temp;
}
for(i=0;i<10;i++){
    printf("%d ", array[i]);
}
return 0;
```

##### 2. 버블 정렬 ( O(n^2) )

: 차례대로 두 항씩 비교하며 좌측 항이 크면 자리 변경을 반복. 최댓값이 차례대로 우측에 쌓이는 형태!

```cpp
int i=0,j=0,temp=0;
int array[10]={1,10,5,8,7,6,4,3,2,9};
for(i=0;i<10;i++){
    for(j=0;j<9-i;j++){
        if(array[j]>array[j+1]){
            temp=array[j];
            array[j]=array[j+1];
            array[j+1]=temp;
        }
    }
}
```

##### 3. 삽입 정렬 ( O(n^2) )

: 데이터가 이미 거의 정렬된 상태이면 어떤 알고리즘보다 빠르다는 특징을 가짐.

범위를 점차 넓혀가며 왼쪽으로 최솟값을 모는 형태. (1씩 증가하는 key(i)의 좌측에 있는 항을 정렬)

```cpp
int i=0,j=0,temp=0;
int array[10]={1, 10, 5, 8, 7, 6, 4, 3, 2, 9};
for(i=0;i<10;i++){
    j=i;
    while(j>=0 && array[j]>array[j+1]){
        temp=array[j];
        array[j]=array[j+1];
        array[j+1]=temp;
        j--;
    }
}
for(i=0;i<10;i++){
    printf("%d ",array[i]);
}
return 0;
```

##### 4. 퀵 정렬(분할 정복 알고리즘 중 하나) ( O(n\*logn) )

: 특정한 값(피벗, 보통 첫 번째 원소)을 기준으로 큰 숫자와 작은 숫자를 서로교환한 뒤에 배열을 반으로 나눔.

C++에서 제공해주는 &lt;algorithm> 라이브러리의 sort()함수를 이용하면 편함.(최악의 경우에서도 O(n\*logn)을 보장. [클릭](https://gmlwjd9405.github.io/2018/05/10/algorithm-quick-sort.html)

| <strong>예시 : {5,3,10,8,1,4,9,2,6,7} key값에 밑줄!</strong><br>1-1 : {5,3,2,8,1,4,9,10,6,7}<br>1-2 : {5,3,2,4,1,8,9,10,6,7}<br>1-3 : {1,3,2,4,'5',8,9,10,6,7} 엇갈림! j와 키값 교체<br><br><br>**좌측 파티션**<br>2-1 : {'1',2,3,4,'5',8,9,10,6,7} i=1, j=0 엇갈림.<br>나머지도 보나마나 차례대로 정렬됨<br>2-2 : {'1','2',3,4,'5',8,9,10,6,7}<br>2-3 : {'1','2','3',4,'5',8,9,10,6,7}<br>2-4 : {'1','2','3','4','5',8,9,10,6,7}<br><br><br>**우측 파티션**<br>3-1-1 : {'1','2','3','4','5',8,7,10,6,9}<br>3-1-2 : {'1','2','3','4','5',8,7,6,10,9}<br>3-1-3 : {'1','2','3','4','5',6,7,'8',10,9} 엇갈림.<br><br><br>3-2-1 : {'1','2','3','4','5','6','7','8',10,9} 엇갈림.<br>3-3-1 : {'1','2','3','4','5','6','7','8','9','10'} i=10, j=9 엇갈림. |
| --- |

```cpp
void quickSort(int *data, int start, int end){
    int temp=0;
    //원소가 1개인 경우
    if(start>=end){
        return;
    }
    int key=start;  //key는 첫 번째 원소.
    int i=start+1;  //순방향으로 key보다 큰 값 찾기.
    int j=end;      //역방향으로 key보다 작은 값 찾기.

    while(i<=j){    //탐색하다가 i와 j가 엇갈릴 때 까지 반복.
        //내림차순으로 변경하고 싶을 때는 아래 와일문의 부등호를 반대로 바꿔주면 됨.

        //키 값보다 큰 값을 만날 때까지 오른쪽으로 이동.
        while(data[i]<=data[key]){
            i++;
        }
        //키 값보다 작은 값을 만날 때까지 왼쪽으로 이동.(단 범위 엇나감 방지를 위해 조건 추가)
        while(data[j]>=data[key] && j>start){
            j--;
        }

        //엇갈린 상태이면 j와 키 값 교체.
        if(i>j){
            temp=data[j];
            data[j]=data[key];
            data[key]=temp;
        }else{ //엇갈리지 않았으면 찾은 i와 j 교체.
            temp=data[j];
            data[j]=data[i];
            data[i]=temp;
        }
    }
    quickSort(data,start,j-1); //왼쪽 파티션
    quickSort(data, j+1, end); //오른쪽 파티션
}
```

---

#### 최대공약수와 최소공배수 구하기 {#gcd-lcm}

<!-- <p class="section-date">2025-02-26</p> -->

##### 최대 공약수

**유클리드 호제법**

- 큰 수를 작은 수로 나눠 나머지를 구한다.
- 그 작은 수와 나머지로 다시 나눈다
- 나머지가 0이 될 때 작은 수가 최대공약수다.

<strong>예시 `gcd(48, 18)`</strong>

1. 48 / **18** = 몫이 2, 나머지가 **12**
2. gcd(18, 12)
3. 18 / **12** = 몫이 1, 나머지가 **6**
4. gcd(12, 6)
5. 12 / **6** = 몫이 2, 나머지가 **0**
6. 나머지가 0이 나왔으니, 작은 수인 6이 최대공약수!

```cpp
function gcd(a,b) {
  if (b == 0) return a;
  return a > b ? gcd(b, a % b) : gcd(a, b % a);
}
```

##### 최소공배수

최소 공배수와 최대 공약수의 관계를 이용한다.

![](/assets/img/tistory/2025-02-26-gcd-lcm/img.png)

- 두 숫자를 곱한 값을 최대공약수로 나누면 최소공배수가 나온다.

```cpp
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
```

---

#### 구간 합 시간 초과 해결하기 (JavaScript) {#js-prefix-sum-timeout}

<!-- <p class="section-date">2025-02-26</p> -->

BOJ 11659 : 배열이 주어지고, 여러 번의 구간합을 구하는 문제.

구간합을 매번 직접 계산하면 `O(n*m)`시간 복잡도가 발생한다.

누적합을 이용하면 O(1)로 구간합을 구할 수 있다.

- 배열의 각 위치까지 누적합을 미리 계산해두고, 구간 합을 빠르게 구하는 기법
- 예를 들어 3부터 5까지의 합이면, 5까지의 누적합 - 2까지의 누적합 하면 되니까 빠르게 계산 가능!

```js
const fs = require('fs');
const input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
const [n, m] = input[0].split(' ').map(Number);

input.shift();
let list = input[0].split(' ').map(Number);

// ✅ 누적 합 배열 생성 (Prefix Sum)
let prefixSum = Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
    prefixSum[i] = prefixSum[i - 1] + list[i - 1];
}

input.shift();

// ✅ 쿼리 처리 (O(1) 연산)
let result = [];
for (let i = 0; i < m; i++) {
    const [a, b] = input[i].split(' ').map(Number);
    result.push(prefixSum[b] - prefixSum[a - 1]);  // O(1)로 구간 합 계산
}

console.log(result.join('\n'));  // 한번에 출력 (출력 시간 최적화)
```

---

#### 다익스트라와 플로이드 와샬 {#dijkstra-floyd-warshall}

<!-- <p class="section-date">2025-06-18</p> -->

##### 차이

- **다익스트라** : **하나의 시작점**에서 **다른 모든 정점까지**의 최소 거리

  - 매번 가장 적은 비용을 가진 노드를 하나씩 꺼내, 가장 적은 비용을 하나씩 선택함.

- **플로이드 와샬** : **모든 시작점**에서 에서 **다른 모든 정점까지**의 최단 거리

  - 애초에 거쳐가는 정점을 하나씩 다 설정해서 직접 확인함. 거쳐가는 정점을 기준으로 최단 거리를 구성함.

##### 우선순위 큐를 이용한 다익스트라

- 우선순위큐 + BFS의 형태를 가진다.
- 각 정점까지의 최단거리를 저장하는 배열 dp[]를 유지하고, 정점을 방문할 때마다 인접한 정점을 모두 검사한다.

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <algorithm>
using namespace std;

const int INF = 1e9;
int V, E, start;

void dijkstra(int start, vector<vector<pair<int, int>>>& graph) {
	// 노드별 거리 저장용
	vector<int> dist(V+1, INF);
    // 우선순위 큐로 cost가 낮은 순으로 정렬됨
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;

	dist[start] = 0;
    pq.push({0, start});

    while (!pq.empty()) {
    	auto [cost, now] = pq.top();
        pq.pop();

        if (dist[now] < cost) continue;

        // 현재 노드에서 이어진 다음 노드 탐색
        for (const auto& [next, weight] : graph[now]) {
        	// 여태 기록해놨던 거리보다 더 적은 비용으로 갈 수 있으면 큐에 push
        	if (dist[next] > cost + weight) {
            	dist[next] = cost + weight;
                pq.push({dist[next], next);
            }
        }
    }

    // 결과 출력
    for (int i=1; i<=V; i++) {
    	if (dist[i] == INF) cout << "INF\n";
        else cout << dist[i] << '\n';
    }
}

int main() {
	cin >> V >> E;
    vector<vector<pair<int, int>>> graph(V+1);

    for (int i=0; i<E; i++) {
    	int a, b, cost;
        cin >> a >> b >> cost;
        graph[a].push_back({cost, b});
        // 양방향일 경우 b->a도 고려해주어야 함.
    }

    cin >> start;
    dijkstra(start, graph);

    return 0;
}
```

##### 모든 쌍 간의 최단거리 구하는 플로이드 와샬

경유점이라는 개념을 알아야 한다.

두 정점 u, v를 잇는 경로가 있다고 할 때, 이 경로는 시작점 u, 끝점 v를 가진다. 이 외에 이 경로는 다른 정점들을 지나쳐서 갈 수도 있다.

[u, n, m, p, v]도 u와 v를 잇는 경로이다. 여기서 [n, m p] 가 경유점이 된다.

이런 식으로 경유점을 이용해서 더 짧은 거리를 찾는 방법이 플로이드 와샬이다.

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

const int INF = 1e9;
int V, E;

int main() {
	cin >> V >> E;
    vector<vector<int>> dist(V+1, INF);

    // 자기 자신까지의 거리는 0
    for (int i=1; i<=V; i++) dist[i][i] = 0;

    for (int i=0; i<E; i++) {
    	int a, b, cost;
        cin >> a >> b >> cost;
        dist[a][b] = c;
    }

    // 플로이드 와샬 알고리즘
    for (int k=1; k<=V; k++) {
    	for (int i=1; i<=V; i++) {
        	for(int j=1; j<=V; j++) {
            	// i -> k에 갈 수 있고, k -> j로 갈 수 있으면
            	if (dist[i][k] != INF && dist[k][j] != INF) {
                	dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
                }
            }
        }
    }

    // 결과 출력
    for (int i=1; i<=V; i++) {
    	for (int j=1; j<=V; j++) {
        	if (dist[i][j] == INF) cout << "INF ";
            else cout << dist[i][j] << ' ';
        }
        cout << '\n';
    }
}
```

---

### C++ 코딩 테스트 문법 {#cpp-notes}

<p class="note-desc">코딩 테스트에서 자주 쓰는 C++ string, map, 반복문 문법 정리.</p>

#### string, 소수 찾기, 에라토스테네스의 체 {#cpp-string-prime-sieve}

<!-- <p class="section-date">2024-07-20</p> -->

<strong>1. n의 약수를 구할 때 n까지의 전체 순회가 아니라, 상한값을 &lt;math.h>의 sqrt(n)까지로 사용해서 돌리면 된다.</strong>

<strong>2. DP를 사용하는 경우는 다음과 같다.</strong>

- 문제를 작은 부분 문제로 나누었을 때, 각 부분 문제의 최적해를 이용해 전체 문제의 최적해를 구할 수 있는 경우
- 동일한 작은 문제들이 반복해서 계산되는 경우
- 이전에 계산된 결과를 저장해 두고 필요할 때 재사용함으로써 계산을 줄일 수 있는 경우.

<strong>3. 약수 구하는 문제에서 상한값을 sqrt(n) 으로 검사해도 효율성 검사에서 100점을 맞지는 못했다.</strong>

![](/assets/img/tistory/2024-07-20-cpp-string-prime-sieve/img.png)

- 1~n까지 돌면 n\*n으로 O(n^2)이 된다.
- sqrt를 쓰더라도 O(n)이 된다.
- 더 줄일 수 있는 방법..? -> 에라토스테네스의 체

![](/assets/img/tistory/2024-07-20-cpp-string-prime-sieve/img.gif)

- 소수 발견! -> 해당 소수의 배수 제거! 를 120까지 반복하면 된다. 그러면 색칠이 안된 나머지가 소수가 된다는 방법론이다.

```cpp
#include <string>
#include <vector>
#include <math.h>

using namespace std;

bool isSosoo(int x) {
    for (int i=2; i<=sqrt(x); i++) {
        if (x % i == 0) return false;
    }
    return true;
}

int solution(int n) {
    int answer = 0;
    vector<bool> v(n+1, true);
    for (int i=2; i<=n; i++) {
        if (!v[i]) continue;
        if (isSosoo(i)) {
            for (int j=1; j*i <=n; j++) {
                v[i*j] = false;
            }
            answer++;
        }
    return answer;
}
```

<strong>4. 벡터는 동적으로도 선언이 가능하다.</strong>

**5. string에서 원하는 문자 싹 다 제거**

```cpp
str.erase(remove(str.begin(), str.end(), ' '), str.end());
```

**6. string에서 특정 단어의 인덱스 찾기**

```cpp
if (str.find(find_str) != string::npos) {
	int index = str.find(find_str);
}
```

**7. string에서 특정 단어 지우기**

```cpp
str.erase(index, str_find.length());
str.insert(index, ".");
```

---

#### char/string 관련 함수 정리 {#cpp-char-string-functions}

<!-- <p class="section-date">2024-07-24</p> -->

##### char

- `isalpha(ch)` : ch가 알파벳 캐릭터인지 판단
- `isupper(ch)` : ch가 대문자인지 판단
- `islower(ch)` : ch가 소문자인지 판단
- `isalnum(ch)` : ch가 문자 혹은 숫자인지 판단
- `isspace(ch)` : ch가 공백문자인지 판단
- `ch = toupper(ch)` : ch를 대문자로 변환
- `ch = tolower(ch)` : ch를 소문자로 변환

##### string

- `str.erase(시작, 개수)` : str에서 시작부터 개수만큼의 문자를 지움.

  - 이터레이터로 하면 시작~끝으로 지정 가능. 인자 하나만 주면 해당 문자만 지움.

- `str.insert(위치, 문자)` : str에서 특정 위치에 문자를 삽입

- `remove(str.begin(), str.end(), 문자)` : 범위에서 특정 문자를 제외한 문자들을 앞쪽으로 이동시켜 새로운 논리적 끝을 반환.

  - ex) "Hello World" -> "HelloWorld "
  - 그래서 `str.erase(remove(str.begin(), str.end(), 문자), str.end())`를 통해 문장 처음부터 끝까지 특정 문자를 제거할 수 있다.

- `str.replace(시작, 끝, 대체할 단어)` : 시작부터 끝까지의 문자를 대체할 단어로 대체.

- `reverse(str.begin(), str.end())` : 문자열을 반전시킴(algorithm 라이브러리 포함 필요)

---

#### string 순회 반복문 {#cpp-string-iteration}

<!-- <p class="section-date">2024-07-26</p> -->

string 조작할 때 일반적인 for문으로 전체 순회를 했었다.

추가로 알게된 범위 기반 반복문에서 js에서 for in 과 같은 반복문을 사용하는데, 정리하고 되새기려고 기록한다.

```cpp
#include <iostream>
#include <string>

using namespace std;

int main() {
    string s = "example";

    // 1. 일반 for 루프
    for (int i = 0; i < s.length(); i++) {
        cout << s[i] << " ";
    }
    cout << endl;

    // 2. 범위 기반 for 루프
    for (char c : s) {
        cout << c << " ";
    }
    cout << endl;

    // 3. Iterator 사용
    for (string::iterator it = s.begin(); it != s.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl;

    // 4. 참조를 사용한 범위 기반 for 루프 (각 문자를 수정해야 할 때 용이)
    for (char& c : s) {
        c = toupper(c);
    }
    cout << s << endl; // EXAMPLE

    return 0;
}
```

---

#### map 정렬 {#cpp-map-sort}

<!-- <p class="section-date">2024-08-08</p> -->

Map을 이용하기 위한 기본적인 문법은 아래와 같다.

```cpp
// 선언
map<int, int> m;

// key 1에 value는 10 대입
m[1] = 10;

// key값이 1인 요소를 찾음
if (m.find(1) != m.end()) {
    cout << "맵에 1이라는 키가 있다.\n";
}
else {
    cout << "맵에 1이라는 키가 없다.\n";
}
```

맵은 기본적으로 **key값을 기준으로 오름차순 정렬**되어 있다.<br>내가 풀고자 했던 문제에서는 value값을 기준으로 오름차순 정렬을 해야 했다. 이 경우에는 vector에 담아서 정렬해 쓸 수 있다.

```cpp
vector<pair<int,int>> vec(m.begin(), m.end());
sort(vec.begin(), vec.end(), cmp);
```

value 기준으로 오름차순으로 정렬되도록 cmp함수는 다음과 같이 작성했다.

```cpp
bool cmp(const pair<int,int>& a, const pair<int,int>& b) {
    if (a.second == b.second) return a.first < b.first;
    return a.second < b.second;
}
```

아래 구문으로 찍어서 테스트해보자.

```cpp
for (auto v : vec) {
   cout << "key: "<< v.first << "\n";
   cout << "value: " << v.second << "\n";
}
```

---

#### 코테에서 자주 쓰는 문법 정리 {#cpp-coding-test-syntax}

<!-- <p class="section-date">2025-03-26</p> -->

웹개발로 지원하다보면.. JavaScript 언어로 강제하는데가 있는가 하면 어디는 Python/C++/Java 인 곳도 있고..결국 다 할 줄 알아야된다.. ㅜㅜ 또륵

![](/assets/img/tistory/2025-03-26-cpp-coding-test-syntax/img.png)

자.. 어쨌든 시작해보자면 크게 **STL** 관련된 거랑, **문자열** 관련된 걸로 분리했습니다.

##### STL 관련

###### 1. `find()` – 특정 키 존재 여부 확인

```cpp
if (mp.find(x) != mp.end()) {
    // 키 x가 존재함
}
```

- 적용 가능한 STL : `map`, `set`, `unordered_map`, `unordered_set`

---

###### 2. `pair`, `make_pair`

```cpp
pair<int, int> p = make_pair(3, 4);
int x = p.first;
int y = p.second;
```

---

###### 3. `sort()`

```cpp
vector<int> v = {3, 1, 4};
sort(v.begin(), v.end());    // 오름차순
sort(v.rbegin(), v.rend());  // 내림차순
```

---

###### 4. `priority_queue` - 우선순위 큐, Max-Heap

```cpp
priority_queue<int> pq;  // Max-Heap
pq.push(3);
pq.push(1);
int top = pq.top();  // 3
pq.pop();
```

- 최댓값이나 최솟값에 접근하는 경우
- 값의 추가나 제거가 찾은 경우
- 반대로 정렬된 데이터에서 특정 값을 찾는 경우에는 **이분 탐색**을 이용!

###### Min-Heap 으로 만들기

```cpp
priority_queue<int, vector<int>, greater<int>> minPq;
```

---

###### 5. `lower_bound`, `upper_bound`

```cpp
vector<int> v = {1, 2, 2, 3, 5};
int idx = lower_bound(v.begin(), v.end(), 2) - v.begin();  // 2의 첫 위치
```

- `lower_bound` : value **이상**이 처음 나오는 위치
- `upper_bound` : value **초과**가 처음 나오는 위치

> 정렬된 컨테이너에서 이분탐색 활용할 때 사용

---

###### 6. `memset` – 배열 초기화

```cpp
int arr[100] = {0};
memset(arr, -1, sizeof(arr));  // 모든 요소를 -1로 초기화
```

> 주의: memset은 0, -1 등 단일 바이트 값만 안전하게 초기화할 수 있음

---

###### 7. 벡터 초기화

```cpp
// 1차원 벡터
int N = 10;
std::vector<int> v(N, 0); // 길이 N, 모든 원소 0으로 초기화

// 2차원 벡터
int row = 5, col = 4;
std::vector<std::vector<int>> grid(row, std::vector<int>(col, 0));

std::vector<std::vector<int>> grid2; // 초기값 없는 버전
```

---

###### 8. `unordered_map`, `unordered_set`

- `map`, `set`보다 **빠른 해시 기반 컨테이너**
- 단, **정렬이 필요**하다면 `map`/`set` 사용

```cpp
unordered_map<int, string> um;
um[1] = "hi";
```

---

###### 9. `tie()` - 구조 분해 할당

```cpp
std::pair<int, int> p = {1, 2};
int a, b;
std::tie(a, b) = p; // 구조 분해
```

- js에만 있는 줄 알았는데 C++에도 있네

---

###### 10. 벡터 뒤집기

```cpp
std::reverse(v.begin(), v.end());
```

---

###### 11. `bitset` - 비트마스킹

```cpp
#include <bitset>
std::bitset<4> bs("1010"); // 4비트
bs.set(1); // 1번 비트 ON
bs.reset(1); // 1번 비트 OFF
bs.test(2); // 2번 비트가 켜졌는지
```

##### String 관련

###### 1. 문자열 순회

```cpp
for (char c : s) {
    std::cout << c;
}

for (int i = 0; i < s.size(); i++) {
    std::cout << s[i];
}
```

- `for (a:b)`는 range-based for loop로, C++ 11에 도입된 문법임

###### 범위 기반 for문 - 참조 순회로 성능이득 보기

```cpp
for (auto x : vec) {
    // x는 vec의 요소를 '복사'한 값
}

for (auto& elem : vec) {
    // x는 vec의 요소에 대한 '참조'
}
```

- `&` 키워드를 붙여 참조해서 접근하면 메모리 절약 및 속도를 줄일 수 있음
- 읽기 전용이면 `const auto&`
- 수정할 거면 `auto&`
- 작은 타입(`int`, `char` 등)은 그냥 auto도 괜찮음

---

###### 2. 문자열 찾기

```cpp
s.find("bc");     // 처음 등장하는 위치
s.rfind("bc");    // 마지막 등장 위치
s.find("xyz") == std::string::npos // 없는 경우
```

---

###### 3. `<cctype>` - 문자 관련 함수들

```cpp
#include <cctype>

isalpha(c); // 알파벳인지
isdigit(c); // 숫자인지
islower(c); // 소문자인지

toupper(c); // 대문자로
tolower(c); // 소문자로
```

---

###### 4. 문자 반복해서 초기화하기

```cpp
std::string s(n, 'x'); // x를 n번 반복한 문자열
```

---

###### 5. `substr()` - 문자열 자르기

```cpp
std::string s = "abcdef";
s.substr(1, 3); // "bcd" (1번 인덱스부터 3개)
```

---

###### 6. `find()` - 문자열 찾기

```cpp
s.find("bc");     // 처음 등장하는 위치
s.rfind("bc");    // 마지막 등장 위치
s.find("xyz") == std::string::npos // 없는 경우
```

---

###### 7. `reverse()` - 문자열 반전

```cpp
std::reverse(s.begin(), s.end());
```

---

###### 8. `set`이용해서 문자열에서 문자 중복 제거

```cpp
std::string s = "banana";
std::set<char> unique(s.begin(), s.end());
```

---

###### 9. `getline()` + `stringstream()` - 토큰으로 문자열 쪼개기

```cpp
#include <sstream>
std::string s = "a,b,c";
std::stringstream ss(s);
std::string token;
while (std::getline(ss, token, ',')) {
    std::cout << token << "\n";
}
```

---

### 문제 풀이 {#problem-solving}

<p class="note-desc">백준·프로그래머스 문제를 풀며 겪은 문제와 해결 과정.</p>

풀이는 모두 C++로 작성했습니다.

#### 프로그래머스 소수찾기 {#programmers-find-prime}

<!-- <p class="section-date">2025-03-26</p> -->

##### 풀이 (비효율적 주의)

```cpp
#include <string>
#include <vector>
#include <cmath>
#include <map>
#include <set>
#include <iostream>

using namespace std;

int solution(string numbers) {
    map<int, int> m;
    set<int> s;

    const int limit = pow(10, numbers.length()) - 1;

    // 넘버 미리 맵에 넣어두기
    for (int i=0; i<numbers.length(); i++) {
        int number = numbers[i] - '0';
        if (m.find(number) == m.end()) {
            m.insert({number, 1});
        }
        else {
            m[number]++;
        }
    }

    // 에라토스테네스의 체 구현
    vector<int> v(limit+1);
    for (int i=2; i<=limit; i++) {
        for (int j=2; i*j<=limit; j++) {
            v[i*j] = -1;
        }
    }

    // 본격 만들 수 있는지 체크
    for (int i=2; i<=limit; i++) {
        map<int, int> copyM;
        copyM.insert(m.begin(), m.end());

        if (v[i] != -1) { // 소수면서
            int num = i;
            bool isValid = true;
            while (num > 0) { // 한자리씩 체크
                int digit = num%10;
                if (copyM.find(digit) == copyM.end() || copyM[digit] == 0) {
                    // 맵에 해당 숫자 없거나 개수가 0개면 만들 수 없는 숫자
                    isValid = false;
                    break;
                }
                copyM[digit]--;
                num /= 10;
            }
            if (isValid) {
                s.insert(i);
            }
        }
    }

    return s.size();
}
```

- 가능한 숫자 조합을 숫자가 3개면 3중 for문, 4개면 4중 for문... 이렇게 돌려야 한다고 생각해서 이걸 구현 못하겠다고 생각함
- 그래서 숫자가 3개면 1~999, 4개면 1~9999로 범위를 잡아서 에라토스테네스 체로 그 안에 소수만 남기고
- 남은 소수에 대해서 주어진 숫자의 조합으로 만들 수 있는지 map을 막 카피하고.. 별 짓을 다했다.

##### 더 나은 해결책

```cpp
#include <string>
#include <vector>
#include <set>
#include <cmath>
#include <algorithm>

using namespace std;

set<int> candidates;

// 숫자 조합 생성
void generate(string current, string rest) {
    if (!current.empty()) {
        candidates.insert(stoi(current));
    }
    for (int i = 0; i < rest.size(); i++) {
        string next = rest;
        next.erase(i, 1);
        generate(current + rest[i], next);
    }
}

// 소수 판별 함수
bool isPrime(int num) {
    if (num <= 1) return false;
    if (num == 2) return true;
    if (num % 2 == 0) return false;
    for (int i = 3; i <= sqrt(num); i += 2) {
        if (num % i == 0) return false;
    }
    return true;
}

int solution(string numbers) {
    generate("", numbers);

    int count = 0;
    for (int num : candidates) {
        if (isPrime(num)) {
            count++;
        }
    }
    return count;
}
```

- 후보자 파악은 재귀함수로 할 수 있다. 인자로 (선택된 넘버, 남은 넘버들) 이렇게 해서 재귀로 돌면서 set에 담아주면 더 효율적으로 돌릴 수 있다.

---

#### 프로그래머스 퍼즐 조각 채우기 {#programmers-puzzle}

<!-- <p class="section-date">2025-03-27</p> -->

어떻게 풀까 막연히 생각해보면,

- 테이블 블록을 bfs로 찾고 (A)
- 게임 보드의 빈공간을 bfs로 찾아서 (B)
- A와 B가 같은 모양일 때 블록 칸 수를 answer에 더해주면 되겠는데?

크게 보면 간단한데, **같은 모양을** 판별하는데 시간이 오래걸렸다.

**회전**을 시킬 수 있기 때문이다...

그래서 같은 모양 판별을 하기 위해서 아래 작업들을 해줬다.

<strong>1.</strong> 같은 모양이더라도 누군 (2,4)부터 그려지고, 누군 (3,8)부터 그려지고.. 하면 비교가 어려우므로 **각 블록들의 좌표를 0-base로** 만들어줬다.

그리고 좌표를 시계방향으로 돌리다 보니까 규칙을 발견했다!!!

현재 좌표를 x, y 라고 하고, 90도 시계방향 회전한 좌표를 x', y'라고 하면 **아래 공식이 성립**된다.

- **x' = y**
- **y' = (돌리기 전 height - 1) - x**

![그림으로 설명해보자면 이렇다.](/assets/img/tistory/2025-03-27-programmers-puzzle/img.png)
<p class="img-caption">그림으로 설명해보자면 이렇다.</p>

<strong>2.</strong> 그래서 **height, width**를 블록 구조체에 담았다.

<strong>3.</strong> 더 빨리 걸러지라고 **블록 개수 cnt**도 블록 구조체에 담았다 ^...^히히

##### 소스코드

로직을 미리 주석으로 적어놓고 구현한거라 주석이 좀 많다.

```cpp
#include <string>
#include <vector>
#include <queue>
#include <iostream>
#include <algorithm>

using namespace std;

struct Axis {
    int x;
    int y;
};

struct Block {
    vector<Axis> points;
    int width;
    int height;
    int cnt;
};

// 상 하 좌 우
int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, -1, 1};
#define MAX_DIR 4

int SIZE;
vector<vector<bool>> visited;
vector<bool> visited1D;
vector<Block> tableBlocks;
vector<Block> blankBlocks;

bool sortAxises(const Axis& a, const Axis& b) {
    return a.x == b.x ? (a.y < b.y) : (a.x < b.x);
}
vector<Axis> bfs(vector<vector<int>>& board, int x, int y, int validValue) {
    vector<Axis> axises;
    queue<Axis> q;

    q.push({x, y});
    axises.push_back({x, y});

    while (!q.empty()) {
        Axis now = q.front();
        q.pop();
        for (int i=0; i<MAX_DIR; i++) {
            Axis next = {now.x + dx[i], now.y + dy[i]};

            // 유효성 체크
            if (next.x < 0 || next.x >= SIZE || next.y < 0 || next.y >= SIZE ||
                visited[next.x][next.y] || board[next.x][next.y] != validValue)
                continue;

            visited[next.x][next.y] = true;
            q.push(next);
            axises.push_back(next);
        }
    }

    return axises;
}

Block convertAxisToBlock(vector<Axis> axises) {
    Block block;
    block.cnt = axises.size();
    Axis min = {51, 51};
    Axis max = {-1, -1};

    // 0-base 블록 리스트 만들기 위해 min-max 체크
    for (const Axis& axis : axises) {
        if (min.x > axis.x) min.x = axis.x;
        if (min.y > axis.y) min.y = axis.y;
        if (max.x < axis.x) max.x = axis.x;
        if (max.y < axis.y) max.y = axis.y;
    }

    // 0-base 블록 넣기
    for (const Axis& axis : axises) {
        block.points.push_back({axis.x - min.x, axis.y - min.y});
    }

    // width, height 계산
    block.width = max.y - min.y + 1;
    block.height = max.x - min.x + 1;

    return block;
}

bool checkValidSize(Block& A, Block& B) {
    // 3-1. 칸 수 동일해야됨
    if (A.cnt != B.cnt) return false;
    // 3-2. 가로:세로 비율이 동일해야됨
    if (!(A.width == B.width && A.height == B.height) &&
        !(A.width == B.height && A.height == B.width)) return false;
    return true;
}

bool checkSameAxises(vector<Axis> A, vector<Axis> B) {
    for (int i=0; i<A.size(); i++) {
        if (A[i].x != B[i].x || A[i].y != B[i].y) return false;
    }
    return true;
}

void rotateAxisesClockWise(Block& block) {
    for (int i=0; i<block.points.size(); i++) {
        int tmpX = block.points[i].x;
        block.points[i].x = block.points[i].y;
        block.points[i].y = block.height - 1 - tmpX;
    }
    int tmpW = block.width;
    block.width = block.height;
    block.height = tmpW;
    return;
}

bool checkSameShapeBlock(Block A, Block B) {
    // 회전 공식 1. x'축은 y축 인덱스가 그대로 오고
    // y'축은 거꾸로 x축이 되네!!!!!!!!!!! 유레카다
    // ✅ x' = y, y' = (size - 1) - x;
    // ⚠️ 단, 이 방법은 width, height가 동일해야 함. 정사각형 안에 있어야 함.

    // 회전 공식 2. 만약 width, height가 다르더라도 size대신
    // 각 축에 width, height를 사용하면 괜찮지 않을까?
    // ✅ x' = y, y' = (기존 height(바뀐 width) - 1) - x;
    sort(A.points.begin(), A.points.end(), sortAxises);
    for (int i=0; i<MAX_DIR; i++) {
        // 같은 좌표 체크
        sort(B.points.begin(), B.points.end(), sortAxises);
        if (checkSameAxises(A.points, B.points)) {
            return true;
        }
        // B 블록 회전
        rotateAxisesClockWise(B);
    }
    return false;
}

int solution(vector<vector<int>> game_board, vector<vector<int>> table) {
    int answer = 0;
    SIZE = table.size();

    // 1. 테이블 위에 있는 블록을 다음과 같이 저장
        // 좌표 리스트 (정렬된 상태, 0-베이스)
        // width, height, 칸 수
    visited = vector<vector<bool>>(SIZE + 1, vector<bool>(SIZE + 1, false));
    for (int i=0; i<SIZE; i++) {
        for (int j=0; j<SIZE; j++) {
            if (!visited[i][j] && table[i][j] == 1) {
                visited[i][j] = true;
                vector<Axis> axises = bfs(table, i, j, 1);
                // 리턴받은 블록 리스트를 Block으로 형변환 후 푸시
                tableBlocks.push_back(convertAxisToBlock(axises));
            }
        }
    }

    // 2. 게임 보드의 빈 칸을 bfs로 찾기
        // 얘도 테이블 블록과 같이 0-base로 (x, y) 저장
            // 제로베이스는 minX, minY를 각각 빼서.
        // width, height, 칸 수
    visited = vector<vector<bool>>(SIZE + 1, vector<bool>(SIZE + 1, false));
    for (int i=0; i<SIZE; i++) {
        for (int j=0; j<SIZE; j++) {
            if (!visited[i][j] && game_board[i][j] == 0) {
                visited[i][j] = true;
                vector<Axis> axises = bfs(game_board, i, j, 0);
                // 리턴받은 블록 리스트를 Block으로 형변환 후 푸시
                blankBlocks.push_back(convertAxisToBlock(axises));
            }
        }
    }

    visited1D = vector<bool>(tableBlocks.size() + 1, false);
    // 3. 게임 보드의 빈 칸에 넣을 수 있는 테이블 블록 찾기
    for (int i=0; i<blankBlocks.size(); i++) {
        for (int j=0; j<tableBlocks.size(); j++) {
            // 같은 사이즈면서 사용한 블록 아니고
            if (!checkValidSize(blankBlocks[i], tableBlocks[j]) || visited1D[j]) continue;
            // 회전시켜서 같은 모양이 나오는지
            if (!checkSameShapeBlock(blankBlocks[i], tableBlocks[j])) continue;
            // 해당 블록 사용 완료
            visited1D[j] = true;
            // 블록 사이즈만큼 answer에 추가
            answer += tableBlocks[j].cnt;
            break;
    }

        }

    return answer;
}
```

##### 후기

머리로 푸는 방법 생각하는데만 거의 1시간이 걸렸다.

코드 작성하고 오류까지 해결하니까 거진 2시간이 걸렸다. 오늘 해봤으니 다음엔 더 잘풀어야지

---

#### 백준 14503: 로봇 청소기 {#boj-14503}

<!-- <p class="section-date">2025-03-28</p> -->

##### 겪은 문제 (멍청)

```cpp
7 7
4 2 1
1 1 1 1 1 1 1
1 0 0 0 1 0 1
1 0 1 1 0 0 1
1 0 0 0 0 1 1
1 0 0 1 0 0 1
1 0 0 0 0 0 1
1 1 1 1 1 1 1
>> 답 11
```

위 케이스에서 답이 11이 나와야 했는데 9가 나왔다.

##### 🔍 문제의 원인

게시판을 돌다보니 나처럼 해당 케이스에서 어려움을 겪는 사람이 있었고, 해결사가 댓글에 루트를 달아주었는데, 이런!!! 나랑 영 다른 길을 간다...

![](/assets/img/tistory/2025-03-28-boj-14503/img.png)

알고보니 멍청한 실수를 했다. 방향이 1~4가 아니라 0~3 인데, 나는 1 베이스를 제로베이스로 만든다고 dir을 -1한 뒤 시작했다...?

...

##### 코드

<strong>이해하기 쉬우라고 일부러 주석을 안지웠다.</strong>

```cpp
#include <iostream>
#include <vector>
#include <cmath>
#include <queue>
using namespace std;

enum floorStatus {
    DIRTY,
    WALL,
    CLEAN
};

vector<vector<int>> floorMap;
int n, m, r, c, d, maxCnt = 0;
// 북 동 남 서 -> +2 % 4 하면 반대 방향이 됨.
int dx[4] = {-1, 0, 1, 0};
int dy[4] = {0, 1, 0, -1};
const int DIR_MAX = 4;

struct Robot {
    int x;
    int y;
    int dir;
    int cnt;
};

void bfs() {
    queue<Robot> q;
    q.push({r, c, d, 0}); // dir은 0-base

    while (!q.empty()) {
        Robot now = q.front();
        q.pop();

        // 현재 칸이 아직 청소되지 않은 경우, 현재 칸을 청소한다.
        if (floorMap[now.x][now.y] == DIRTY) {
            floorMap[now.x][now.y] = CLEAN;
            now.cnt++;
            maxCnt = max(maxCnt, now.cnt);
        }

        // 현재 칸의 주변 4칸 중 청소되지 않은 빈 칸이 없는 경우,
        bool isAnyDirty = false;
        for (int i=0; i<DIR_MAX; i++) {
            int mx = now.x + dx[i];
            int my = now.y + dy[i];
            if (mx < 0 || my < 0 || mx >= n || my >= m) continue;
            if (floorMap[mx][my] == DIRTY) isAnyDirty = true;
        }

        // 바라보는 방향을 유지한 채로 한 칸 후진할 수 있다면 한 칸 후진하고 1번으로 돌아간다.
        // 바라보는 방향의 뒤쪽 칸이 벽이라 후진할 수 없다면 작동을 멈춘다.
        if (!isAnyDirty) {
            int mx = now.x + dx[(now.dir + 2) % 4];
            int my = now.y + dy[(now.dir + 2) % 4];
            if (mx < 0 || my < 0 || mx >= n || my >= m || floorMap[mx][my] == WALL) continue;
            q.push({mx, my, now.dir, now.cnt});
            continue;
        }

        // 현재 칸의 주변 4칸 중 청소되지 않은 빈 칸이 있는 경우,
        // 반시계 방향으로 90도 회전한다.
        int newDir = (now.dir - 1 + 4) % 4;

        // 바라보는 방향을 기준으로 앞쪽 칸이 청소되지 않은 빈 칸인 경우 한 칸 전진한다.
        int mx = now.x + dx[newDir];
        int my = now.y + dy[newDir];
        if (mx >= 0 && my >= 0 && mx < n && my < m) {
            if (floorMap[mx][my] == DIRTY) {
                q.push({mx, my, newDir, now.cnt});
                continue;
            }
        }
        // 앞 칸이 청소 된 칸이면 계속 회전해서 청소 안된 칸을 찾아야 함.
        q.push({now.x, now.y, newDir, now.cnt});

    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> n >> m;
    cin >> r >> c >> d;
    floorMap = vector<vector<int>>(n, vector<int>(m));

    // 1 : 벽, 0 : 청소 안된 곳
    for (int i=0; i<n; i++) {
        for (int j=0; j<m; j++) {
            cin >> floorMap[i][j];
        }
    }

    bfs();
    cout << maxCnt << '\n';

    return 0;
}
```

---

#### 백준 17143: 낚시왕 {#boj-17143}

<!-- <p class="section-date">2025-04-01</p> -->

상어를 크기순으로 소팅하고 시작해서, 해당 칸에 이미 상어가 있으면 나중에 온 상어는 추가하지 않도록 했다.

##### 🤔 겪은 문제

- 상어를 이동시킬 때 **shark.speed만큼 반복** 하다보니 **시간 초과가 발생**했다.
- 100 (턴) × 1000 (속력) × 10,000 (상어 수) = <strong>1,000,000,000 (10억 번 연산)</strong>
- 1억이면 1~2초정도 걸린다고 하는데, 이 경우면 10초가 넘게된다..

##### 💡 문제 해결

- 현재 위치에서 한 주기를 돌면 다시 현재 위치로 오니까
- 주기를 계산해서 모듈러 연산으로 주기만큼 제거하고 나머지 이동량만큼만 이동시켰다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
using namespace std;

struct Shark {
    int x;
    int y;
    int speed;
    int dir;
    int size;
};
// 상 하 우 좌
int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, 1, -1};
const int DIR_MAX = 4;

bool cmp(Shark a, Shark b) {
    return a.size >= b.size;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int r, c, m, sum = 0;
    vector<Shark> sharks;
    cin >> r >> c >> m;
    vector<vector<int>> sea(r, vector<int>(c, 0));
    for (int i=0; i<m; i++) {
        int rr, cc, s, d, z;
        cin >> rr >> cc >> s >> d >> z;
        sharks.push_back({rr-1,cc-1,s,d-1,z});
        sea[rr-1][cc-1] = z;
    }

    sort(sharks.begin(), sharks.end(), cmp);

    for (int i=0; i<c; i++) {
        // 낚시왕이 오른쪽으로 한 칸 이동한다.
        // 낚시왕이 있는 열에 있는 상어 중에서 땅과 제일 가까운 상어를 잡는다. 상어를 잡으면 격자판에서 잡은 상어가 사라진다.
        for (int j=0; j<r; j++) {
            if (sea[j][i] > 0) {
                sum += sea[j][i];
                sea[j][i] = -1;
                break;
            }
        }

        vector<vector<int>> newSea(r, vector<int>(c, 0));
        vector<Shark> newSharks;

        // 상어가 이동한다.
        for (int j=0; j<sharks.size(); j++) {
            Shark now = sharks[j];
            if (sea[now.x][now.y] == -1) continue;
            // 이동
            int jugi = (now.dir == 0 || now.dir == 1) ? 2 * (r - 1) : 2 * (c - 1);
            int move = now.speed % jugi;
            int x = now.x, y = now.y, d = now.dir;
            for (int s = 0; s < move; ++s) {
                int nx = x + dx[d];
                int ny = y + dy[d];

                // 벽에 닿으면 방향 반대로
                if (nx < 0 || nx >= r || ny < 0 || ny >= c) {
                    if (d == 0) d = 1;
                    else if (d == 1) d = 0;
                    else if (d == 2) d = 3;
                    else if (d == 3) d = 2;

                    // 방향 바꾸고 다시 계산
                    nx = x + dx[d];
                    ny = y + dy[d];
                }

                x = nx;
                y = ny;
            }

            if (newSea[x][y] == 0) {
                newSharks.push_back({x, y, now.speed, d, now.size});
                newSea[x][y] = now.size;
            }
        }
        sharks = newSharks;
        sea = newSea;
    }

    cout << sum << '\n';

    return 0;
}
```

---

#### 백준 14891: 톱니 바퀴 {#boj-14891}

<!-- <p class="section-date">2025-04-01</p> -->

- 왼쪽(9시 방향)과 오른쪽(3시 방향)의 인덱스를 기억해서
- 시계 방향 회전 시 인덱스가 하나씩 줄어들고
- 반시계 방향 회전 시 인덱스가 하나씩 늘어나는 원리를 이용함.

##### 🤔 겪은 문제

- 회전을 하기 전에 양 옆의 노드랑 같은지 체크하고, 회전한 뒤에 다른 값을 가지던 톱니는 반대로 회전해줘야하는데
- 회전을 한 뒤에 양 옆의 노드를 비교하니까 결과가 다르게 나옴 ㅜㅜ

##### 💡 문제 해결

- 회전하는 로직을 재귀함수의 맨 뒤로 이동시켜서 회전을 나중에 수행하도록 변경!

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;
struct Topni {
    int leftIdx; // 9시
    int rightIdx; // 3시
};
const int TOPNI_LENGTH = 8;
const int TOPNI_COUNT = 4;
vector<vector<int>> topni(TOPNI_COUNT, vector<int>(TOPNI_LENGTH));
vector<Topni> status(TOPNI_LENGTH, {6, 2});

void rotateTopni(int idx, int rotateDir) {
    status[idx].leftIdx -= rotateDir;
    status[idx].rightIdx -= rotateDir;
    status[idx].leftIdx = (status[idx].leftIdx + TOPNI_LENGTH) % TOPNI_LENGTH;
    status[idx].rightIdx = (status[idx].rightIdx + TOPNI_LENGTH) % TOPNI_LENGTH;
}

void moveTopni(int beforeValue, int beforeRotate, int idx, int dir) {
    // 진행 방향이 우측이면 9시랑 비교해야되고
    int checkValue;
    if (dir == 1) {
        if (beforeValue == topni[idx][status[idx].leftIdx]) {
            return;
        }
    }
    // 왼쪽이면 3시랑 비교
    else if (dir == -1) {
        if (beforeValue == topni[idx][status[idx].rightIdx]) {
            return;
        }
    }
    // 회전
    int newRotate = (beforeRotate == -1) ? 1 : -1;
    const int nextIdx = idx + dir;
    if (nextIdx >= 0 && nextIdx < TOPNI_COUNT) {
        if (dir == 1) {
            moveTopni(topni[idx][status[idx].rightIdx], newRotate, idx + dir, dir);
        }
        else if (dir == -1) {
            moveTopni(topni[idx][status[idx].leftIdx], newRotate, idx + dir, dir);
        }
    }
    rotateTopni(idx, newRotate);
    return;
}

int calculateAnswer() {
    int ans = 0;
    for (int i=0; i<4; i++) {
        int idx12 = status[i].rightIdx - 2;
        idx12 = (idx12 + TOPNI_LENGTH) % TOPNI_LENGTH;
        if (topni[i][idx12] == 1) ans += pow(2, i);
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int k;

    for (int i=0; i<TOPNI_COUNT; i++) {
        string str;
        cin >> str;
        for(int j=0; j<TOPNI_LENGTH; j++) {
            topni[i][j] = str[j] - '0';
        }
    }

    cin >> k;
    for (int i=0; i<k; i++) {
        int n, rotateDir;
        cin >> n >> rotateDir;
        n--; // for 0-base

        if (n + 1 < TOPNI_COUNT) {
            // 오른쪽 전파();
            moveTopni(topni[n][status[n].rightIdx], rotateDir, n+1, 1);
        }
        if (n - 1 >= 0) {
            // 왼쪽 전파(인덱스, 진행 방향(+1/-1), 회전 방향(+1/-1));
            moveTopni(topni[n][status[n].leftIdx], rotateDir, n-1, -1);
        }
        rotateTopni(n, rotateDir);
    }
    cout << calculateAnswer() << '\n';

    return 0;
}
```

---

#### 백준 16236: 아기 상어 {#boj-16236}

<!-- <p class="section-date">2025-04-01</p> -->

우리 조카가 보는 아기상어는 귀여운데.. 문제 속 아기 상어는 그렇게 귀엽진 않다.. 약육강식 야생의 상어다.

![](/assets/img/tistory/2025-04-01-boj-16236/img.png)

- 문제 이해의 미흡이 가장 크다....
- 끝까지 다 안읽고 int n.. 하고 코드를 쓰고있다..(^.ㅜ) 습관을 고치자!!!!

##### 🔍 문제 파악

- 상어는 현재 크기만큼의 물고기를 먹어야 사이즈업을 한다!

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

struct sharkMove {
    int x;
    int y;
    int time;
};
int n, sx, sy, sSize = 2, t = 0, eatCnt = 0;
vector<vector<int>> v;
int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, -1, 1};
const int DIR_MAX = 4;
bool sortQ(sharkMove a, sharkMove b) {
    if (a.x < b.x) return true;
    else if (a.x > b.x) return false;
    else {
        if (a.y < b.y) return true;
        else return false;
    }
}
bool bfsFind() {
    queue<sharkMove> q;
    vector<vector<bool>> visited(n, vector<bool>(n, false));
    vector<sharkMove> ready;
    q.push({sx, sy, 0});
    visited[sx][sy] = true;

    while (!q.empty()) {
        sharkMove now = q.front();
        q.pop();
        if (v[now.x][now.y] > 0 && v[now.x][now.y] <= 6 &&
            v[now.x][now.y] < sSize) {
            if (ready.empty())
                ready.push_back(now);
            else if (ready[0].time == now.time) {
                ready.push_back(now);
            }
            continue;
        }

        for (int i=0; i<DIR_MAX; i++) {
            int mx = now.x + dx[i];
            int my = now.y + dy[i];

            if (mx < 0 || mx >= n || my < 0 || my >= n) continue;
            if (visited[mx][my] || v[mx][my] > sSize) continue;

            visited[mx][my] = true;
            q.push({mx, my, now.time+1});
        }
    }
    if (!ready.empty()) {
        // readyQ 중에서 가장 위에 있으면서, 가장 왼쪽에 있는 물고기 먹음
        sort(ready.begin(), ready.end(), sortQ);
        sharkMove now = ready[0];
        v[now.x][now.y] = 0;
        sx = now.x;
        sy = now.y;
        t += now.time;
        eatCnt++;
        return true;
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> n;
    v = vector<vector<int>>(n, vector<int>(n));
    for (int i=0; i<n; i++) {
        for (int j=0; j<n; j++) {
            cin >> v[i][j];
            if (v[i][j] == 9) {
                sx = i;
                sy = j;
            }
        }
    }
    v[sx][sy] = 0;

    while (true) {
        // 상어 주변에 있는 상어보다 크기가 작은 물고기 찾기
        if (bfsFind()) {
            if (sSize == eatCnt) {
                sSize++;
                eatCnt = 0;
            }
        }
        else {
            break;
        }
        // 찾으면 해당 물고기 먹고, 상어 크기 증가, 시간 증가
        // 다 돌았는데 못찾으면 종료
    }

    cout << t << '\n';

    return 0;
}
```

---

#### 백준 16235: 나무 재테크 {#boj-16235}

<!-- <p class="section-date">2025-04-01</p> -->

문제 안에 봄, 여름, 가을 겨울이 있는 마치 폭싹 속았수다 같은 문제였다..

![](/assets/img/tistory/2025-04-01-boj-16235/img.webp)

##### 🤔 겪은 문제

- 시간 초과..

  - 로직은 잘못된 게 없는 것 같은데 시간 초과가 났다.

##### 🔍 문제 파악

- 기존 코드에서 vector에 새로 추가할 나무를 다 담아놓고, 매년마다 맨 처음에 age 오름차순 기준으로 정렬했었다.

- 이를 해결하기 위해서 연도에 해당하는 for문 들어가기 전에 정렬을 1번만 하고,

- 나무를 저장하는 자료구조를 deque로 변경하고, 새로 추가될 나무들은 맨 앞에 삽입하도록 수정했다.

  - 이후에는 babyTrees라는 deque를 따로 분리해서 매년 겨울 종료 후 앞에 붙여주도록 했다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <deque>
#include <cmath>
#include <algorithm>

using namespace std;

struct Tree {
    int x;
    int y;
    int age;
};

vector<vector<int>> field;
vector<vector<int>> fertilizer;
// 상하좌우 좌상 좌하 우상 우하
int dx[8] = {-1, 1, 0, 0, -1, 1, -1, 1};
int dy[8] = {0, 0, -1, 1, -1, -1, 1, 1};
const int DIR_MAX = 8;

bool sortTrees(Tree a, Tree b) {
    return a.age < b.age;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int n, m, k;
    cin >> n >> m >> k;

    deque<Tree> aliveTrees;
    fertilizer = vector<vector<int>>(n, vector<int>(n));
    field = vector<vector<int>>(n, vector<int>(n, 5));
    for (int i=0; i<n; i++) {
        for (int j=0; j<n; j++) {
            cin >> fertilizer[i][j];
        }
    }

    for (int i=0; i<m; i++) {
        int x, y, z;
        cin >> x >> y >> z;
        aliveTrees.push_back({x-1, y-1, z});
    }

    sort(aliveTrees.begin(), aliveTrees.end(), sortTrees);
    for (int i=0; i<k; i++) {
        deque<Tree> newAliveTrees;
        deque<Tree> babyTrees;
        vector<Tree> dieTrees;
        // 봄 : 나이만큼 양분 먹고 나이 증가
        // 어린 순으로 먹고 못/덜먹은 애들은 사망
        for (int j=0; j<aliveTrees.size(); j++) {
            Tree now = aliveTrees[j];
            if (field[now.x][now.y] >= now.age) {
                field[now.x][now.y] -= now.age;
                newAliveTrees.push_back({now.x, now.y, now.age+1});
            }
            else {
                dieTrees.push_back(now);
            }
        }

        // 여름 - 죽은 나무 양분 전환
        for (int j=0; j<dieTrees.size(); j++) {
            Tree now = dieTrees[j];
            field[now.x][now.y] += now.age / 2;
        }

        // 가을 - 나무 번식
        for (int j=0; j<newAliveTrees.size(); j++) {
            Tree now = newAliveTrees[j];
            if (now.age % 5 == 0) {
                // 인접 8칸에 나이 1인 나무 생성
                for (int s=0; s<DIR_MAX; s++) {
                    int mx = now.x + dx[s];
                    int my = now.y + dy[s];
                    if (mx < 0 || mx >= n || my < 0 || my >= n) continue;
                    babyTrees.push_front({mx, my, 1});
                }
            }
        }

        // 겨울
        for (int j=0; j<n; j++) {
            for (int s=0; s<n; s++) {
                field[j][s] += fertilizer[j][s];
            }
        }
        while (!babyTrees.empty()) {
            newAliveTrees.push_front(babyTrees.back());
            babyTrees.pop_back();
        }
        aliveTrees = newAliveTrees;
    }
    cout << aliveTrees.size() << '\n';

    return 0;
}
```

---

#### 백준 14502: 연구소 {#boj-14502}

<!-- <p class="section-date">2025-04-02</p> -->

이전에 낚시왕 문제에서 **1억이면 1~2초정도 걸린다**는 걸 배웠다.

그래서 최악을 생각해보니 1억 미만이길래 아 그럼 완전탐색으로 풀어도 되겠구나 싶어서 무려 6중 for 문을 만들었다 ㅋㅋ

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

struct Axis {
    int x;
    int y;
};

int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, -1, 1};
const int DIR_MAX = 4;

int n, m;
const int WALL_MAX = 3;
const int WALL = 1;
const int VIRUS = 2;
const int EMPTY = 0;
vector<vector<int>> v;

int bfs(queue<Axis> viruses) {
    vector<vector<bool>> visited(n, vector<bool>(m, false));
    int cnt = 0;

    while(!viruses.empty()) {
        Axis now = viruses.front();
        viruses.pop();

        if (v[now.x][now.y] == EMPTY) {
            cnt++;
        }

        for (int i=0; i<DIR_MAX; i++) {
            int mx = now.x + dx[i];
            int my = now.y + dy[i];
            if (mx < 0 || mx >= n || my < 0 || my >= m ||
                visited[mx][my] || v[mx][my] != EMPTY) continue;
            visited[mx][my] = true;
            viruses.push({mx, my});
        }
    }

    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int minVirus = 65;
    int emptyCnt = 0;
    cin >> n >> m;

    v = vector<vector<int>> (n, vector<int>(m));
    queue<Axis> viruses;
    for (int i=0; i<n; i++) {
        for (int j=0; j<m; j++) {
            cin >> v[i][j];
            if (v[i][j] == VIRUS) {
                viruses.push({i, j});
            }
            else if (v[i][j] == EMPTY) {
                emptyCnt++;
            }
        }
    }

    for (int i=0; i<n; i++) {
        for (int j=0; j<m; j++) {
            if (v[i][j] != EMPTY) continue;
            v[i][j] = WALL;

            for (int x=0; x<n; x++) {
                for (int y=0; y<m; y++) {
                    if ((i == x && j == y) || v[x][y] != EMPTY) continue;
                    v[x][y] = WALL;

                    for (int a=0; a<n; a++) {
                        for (int b=0; b<m; b++) {
                            if ((i == a && j == b) ||
                                (x == a && y == b) ||
                                v[a][b] != EMPTY) continue;
                            v[a][b] = WALL;

                            int bfsResult = bfs(viruses);
                            minVirus = min(minVirus, bfsResult);

                            v[a][b] = EMPTY;
                        }
                    }
                    v[x][y] = EMPTY;
                }
            }
            v[i][j] = EMPTY;
        }
    }
    int safe = emptyCnt - minVirus - WALL_MAX;
    cout << safe << '\n';

    return 0;
}
```

---

#### 백준 14890: 경사로 {#boj-14890}

<!-- <p class="section-date">2025-04-02</p> -->

![](/assets/img/tistory/2025-04-02-boj-14890/img.jpg)

##### 💡 해결 방법

- 행 열에 대해 검사하는 bfsRow()와 bfsCol()을 만듦.

  - 재귀로 구현할 수도 있었을텐데 queue를 쓰는게 더 편할 것 같아서 이렇게 짬.

- 그리고 이미 경사로가 만들어진 것을 구분하기 위해 already라는 bool형 벡터를 만들어놓고 탐색 시작.

- 경우의 수는 다음과 같음

  - 앞으로 이동할 곳의 높이가 더 높은 경우
  - 더 낮은 경우

- 각 경우에 맞게 경사로를 설치할 수 있는지 여부를 판단해서 불가하면 false를 리턴하도록 함수를 설계함.

##### 💻 코드 (주석 포함)

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

struct Axis {
    int x;
    int y;
};

int n, l;
vector<vector<int>> v;

bool bfsRow(int idx) {
    // ROW 기준
    vector<int> already(n, false);
    queue<Axis> q;
    q.push({idx, 0});

    while(!q.empty()) {
        Axis now = q.front();
        q.pop();

        int mx = now.x;
        int my = now.y + 1;
        if (my >= n) break;

        // 경사 차이가 2 이상 난다면 불가
        if (abs(v[now.x][now.y] - v[mx][my]) > 1) return false;

        // 경사 차이가 1인데, 경사로를 놓을 수 없으면 불가
        // 1. 앞으로 이동할 높이가 더 높을 때
        if (v[now.x][now.y] < v[mx][my]) {
            // 낮은쪽 길이가 l이상인지, 이미 놓여진 경사로가 없는지 체크
            int startIdx = now.y - l + 1;
            if (startIdx < 0) return false;
            for (int i=now.y; i>=startIdx; i--) {
                if (v[now.x][now.y] != v[now.x][i] || already[i]) return false;
            }

            // 경사로 추가
            for (int i=now.y; i>=startIdx; i--) {
                already[i] = true;
            }
        }

        // 2. 앞으로 이동할 높이가 더 낮을 때
        else if (v[mx][my] < v[now.x][now.y]) {
            // 이동할 곳에 경사로 놓고, l만큼 길이가 유지되는지 확인
            int endIdx = my + l - 1;
            if (endIdx >= n) return false;
            for (int i=my; i<= endIdx; i++) {
                if (v[mx][my] != v[mx][i] || already[i]) return false;
            }

            for (int i=my; i<= endIdx; i++) {
                already[i] = true;
            }
            // l만큼 유지된다면 경사로가 끝나는 위치를 push
            my = endIdx;
        }

        // 위 케이스 모두 통과 시 패스
        q.push({mx, my});
    }
    return true;
}

bool bfsCol(int idx) {
    // COL 기준
    vector<int> already(n, false);
    queue<Axis> q;
    q.push({0, idx});

    while(!q.empty()) {
        Axis now = q.front();
        q.pop();

        int mx = now.x + 1;
        int my = now.y;

        if (mx >= n) break;

        // 경사 차이가 2 이상 난다면 불가
        if (abs(v[now.x][now.y] - v[mx][my]) > 1) return false;

        // 경사 차이가 1인데, 경사로를 놓을 수 없으면 불가
        // 1. 앞으로 이동할 높이가 더 높을 때
        if (v[now.x][now.y] < v[mx][my]) {
            // 낮은쪽 길이가 l이상인지, 이미 놓여진 경사로가 없는지 체크
            int startIdx = now.x - l + 1;

            if (startIdx < 0) return false;
            for (int i=now.x; i>=startIdx; i--) {
                if (v[now.x][now.y] != v[i][now.y] || already[i]) return false;
            }

            // 경사로 추가
            for (int i=now.x; i>=startIdx; i--) {
                already[i] = true;
            }
        }

        // 2. 앞으로 이동할 높이가 더 낮을 때
        else if (v[mx][my] < v[now.x][now.y]) {
            // 이동할 곳에 경사로 놓고, l만큼 길이가 유지되는지 확인
            int endIdx = mx + l - 1;
            if (endIdx >= n) return false;
            for (int i=mx; i<= endIdx; i++) {
                if (v[mx][my] != v[i][my] || already[i]) return false;
            }

            for (int i=mx; i<= endIdx; i++) {
                already[i] = true;
            }
            // l만큼 유지된다면 경사로가 끝나는 위치를 push
            mx = endIdx;
        }

        // 위 케이스 모두 통과 시 패스
        q.push({mx, my});
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    // 하나의 행, 열에 대해서 높이 차이가 날 때
    // 낮은 높이 쪽 길이가 L만큼 이어진다면
    // 경사로를 놓을 수 있음.
    int cnt = 0;
    cin >> n >> l;
    v = vector<vector<int>> (n, vector<int>(n));
    for (int i=0; i<n; i++) {
        for (int j=0; j<n; j++) {
            cin >> v[i][j];
        }
    }

    for (int i=0; i<n; i++) {
        // 행 기준 검사
        if (bfsRow(i)) {
            cnt++;
        }

        // 열 기준 검사
        if (bfsCol(i)) {
            cnt++;
        }
    }

    cout << cnt << '\n';

    return 0;
}
```

---

#### 백준 15684: 사다리 조작 {#boj-15684}

<!-- <p class="section-date">2025-04-02</p> -->

![흐으음...](/assets/img/tistory/2025-04-02-boj-15684/img.jpg)
<p class="img-caption">흐으음...</p>

##### 🤔 겪은 문제

- 백트래킹으로 푸는 방법을 아예 몰라서 1~3중까지 for문으로 구현해 풀려고 하였으나, 코드가 길어지다보니 로직에 오류가 생겼음.
- 그래서 문제를 풀지 못했다 ㅜㅜ 복습을 할 때 참고하려고 가장 마음에 드는 풀이를 보고 글을 적는다.

##### 💡 해결 방법

- DFS 백트래킹을 적용함.

- check() 함수는 열에 대해 순회하며

  - 현재 위치에 true가 있으면 다리를 타고 우측으로 이동하므로 pos를 ++,
  - 현재 위치 좌측에 true가 있으면 다리를 타고 좌측으로 이동하므로 pos를 --해서
  - 최종 pos가 시작한 열과 동일하면 조건을 만족한다고 판단함.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

int N, M, H;
int minCnt = 4;
vector<vector<bool>> ladder(31, vector<bool>(11, false));

bool check() {
    for (int i=1; i<=N; i++) {
        int pos = i;

        for (int j=1; j<=H; j++) {
            if (ladder[j][pos]) pos++;
            else if (ladder[j][pos-1]) pos--;
        }

        if (pos != i) return false;
    }

    return true;
}

void DFS(int h, int cnt) {
    if (cnt >= minCnt) return;
    if (check()) minCnt = cnt;

    for (int i=h; i<=H; i++) {
        for (int j=1; j<N; j++) {
            if (ladder[i][j] || ladder[i][j-1] || ladder[i][j+1]) continue;
            ladder[i][j] = true;
            DFS(i, cnt+1);
            ladder[i][j] = false;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> N >> M >> H;

    for (int i=0; i<M; i++) {
        int a, b;
        cin >> a >> b; // 1-base
        ladder[a][b] = true;
    }

    DFS(1,0);

    if (minCnt > 3) cout << -1;
    else cout << minCnt;

    return 0;
}
```

---

#### 백준 15685: 드래곤 커브 {#boj-15685}

<!-- <p class="section-date">2025-04-03</p> -->

![from GPT (문제와 연관은 없음)](/assets/img/tistory/2025-04-03-boj-15685/img.png)
<p class="img-caption">from GPT (문제와 연관은 없음)</p>

##### 🤯 실패한 원인

- 드래곤 커브 구현 방법을 생각하는 과정에서 방향 변화에 규칙이 있을 것 같다고 유추는 하였으나,
- 규칙을 발견을 못했고, 공식으로 풀어내지 못함 ㅜㅜ (결국 답안을 보고 풀이했다...)

##### 💡 해결 방법

- 드래곤 커브 n세대는 드래곤 커브 n-1세대의 **방향을 역순**으로 해서, <strong>+1한 뒤(반시계 90도 회전) %4</strong>를 하면 된다.
- (x+1)%4까지는 계산해봤는데 역순일거라고 생각을 전혀 못했다.
- 회전을 하게되면 방향의 순서가 바뀌게 되어서 역순이 되는데 그걸 캐치를 못했다... 다음에 비슷한 문제가 나오면 생각해서 풀 수 있도록 잘 익혀두자!!

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

const int SIZE = 101;
bool board[SIZE][SIZE] = {false,};

int dx[] = {1, 0, -1, 0};
int dy[] = {0, -1, 0, 1};

void drawDragonCurve(int x, int y, int d, int g) {
    vector<int> dirList = {d};
    for (int gen=0; gen<g; gen++) {
        vector<int> reverse;
        for (int i=dirList.size()-1; i>=0; i--) {
            reverse.push_back((dirList[i]+1)%4);
        }
        dirList.insert(dirList.end(), reverse.begin(), reverse.end());
    }
    board[y][x] = true;
    for (int dir : dirList) {
        y += dy[dir];
        x += dx[dir];
        board[y][x] = 1;
    }
}

int countSquares() {
    int cnt = 0;
    for (int i=0; i<SIZE-1; i++) {
        for (int j=0; j<SIZE-1; j++) {
            if (board[i][j] && board[i][j + 1] &&
                board[i + 1][j] && board[i + 1][j + 1]) {
                ++cnt;
            }
        }
    }
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int n;

    cin >> n;
    for (int i=0; i<n; i++) {
        int x, y, d, g;
        cin >> x >> y >> d >> g;
        drawDragonCurve(x, y, d, g);
    }

    cout << countSquares() << '\n';

    return 0;
}
```

---

#### 백준 1149: RGB거리 {#boj-1149}

<!-- <p class="section-date">2025-04-03</p> -->

![](/assets/img/tistory/2025-04-03-boj-1149/img.png)

##### 🤔 겪은 문제

- DFS 백트래킹으로 풀었다가 시간 초과가 발생했다.

##### 💡 해결 방법

- 알고리즘 보기를 눌러보고 DP로 풀어야 한다는 점을 알게됐다. 그래서 DP로 풀이했는데 너무 오랜만에 DP문제 혼자 성공해서 뿌듯해서 로그를 남긴다 😆

- <strong>근데, DP로 풀어야하는 문제인지를 어떻게 알 수 있을까?</strong>

  - 각 집마다 3가지 색상을 선택할 수 있음. 최악의 경우에 **3^1000**이 됨.
  - int의 범위가 -2^31 ~ 2^31 - 1 이므로, 엄~~~~청 큰 수다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

int dx[] = {1, 0, -1, 0};
int dy[] = {0, -1, 0, 1};

struct Price {
    int r;
    int g;
    int b;
};

enum COLOR {
    RED,
    GREEN,
    BLUE,
    COLOR_MAX
};

int N;
vector<Price> prices;
int dp[1001][COLOR_MAX];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> N;
    for (int i=0; i<N; i++) {
        int r, g, b;
        cin >> r >> g >> b;
        prices.push_back({r, g, b});
    }

    dp[0][RED] = prices[0].r;
    dp[0][GREEN] = prices[0].g;
    dp[0][BLUE] = prices[0].b;

    for (int i=1; i<N; i++) {
        dp[i][RED] = min(dp[i-1][GREEN] + prices[i].r,
            dp[i-1][BLUE] + prices[i].r);
        dp[i][GREEN] = min(dp[i-1][RED] + prices[i].g,
            dp[i-1][BLUE] + prices[i].g);
        dp[i][BLUE] = min(dp[i-1][RED] + prices[i].b,
            dp[i-1][GREEN] + prices[i].b);
    }

    int minPrice = min({dp[N-1][RED], dp[N-1][GREEN], dp[N-1][BLUE]});

    cout << minPrice << '\n';

    return 0;
}
```

---

#### 백준 1916: 최소비용 구하기 {#boj-1916}

<!-- <p class="section-date">2025-04-11</p> -->

##### 💡 다익스트라 해결 포인트

- 그래프 자체를 `vector<pair<int, int>> buses[N];` 으로 선언해서 a->b로 이어지는 간선을 <strong>`buses[a].push_back({b, 비용});`</strong> 이렇게 표현한다.
- 그래프를 탐색할 때는 **Priority Queue**를 사용해서 비용이 작은 순서로 순회하도록 한다.
- 선언은 오름차순이면 `priority_queue<pair<int, int>> pq;`
- 내림차순이면 `priority_queue<pair<int, int>, vector<pair<int,int>>, less<>> pq;`
- 시작 노드부터 출발해서 누적된 거리를 담기 위한 dist 배열은 최댓값으로 초기화한다.

##### 💻 코드

```ts
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    // N개의 도시
    // M개의 버스
    // A->B 버스 비용 최소화

    int N, M, A, B;
    cin >> N >> M;
    vector<pair<int, int>> buses[N+1];
    vector<int> dist(N+1, 100000001);
    for (int i=0; i<M; i++) {
        int de, ar, p;
        cin >> de >> ar >> p;
        buses[de].push_back(make_pair(ar, p));
    }
    cin >> A >> B;

    // 다익스트라
    // 시작점부터 B노드까지 가면서 최솟값 찾기
    priority_queue<pair<int, int>> pq;
    pq.push({0, A}); // 비용, 시작 노드 (앞에 오는 애 기준으로 정렬하니까 무조건 비용이 앞으로 와야 함)
    dist[A] = 0;
    while(!pq.empty()) {
        int cost = pq.top().first;
        int cur = pq.top().second;
        pq.pop();

        if (dist[cur] < cost) continue;

        for (int i=0; i<buses[cur].size(); i++) {
            int next = buses[cur][i].first;
            int nextCost = cost + buses[cur][i].second;
            if (dist[next] > nextCost) {
                dist[next] = nextCost;
                pq.push({nextCost, next});
            }
        }
    }
    cout << dist[B] << '\n';

    return 0;
}
```

---

#### 백준 2096: 내려가기 {#boj-2096}

<!-- <p class="section-date">2025-04-11</p> -->

##### 🤔 겪은 문제

- 최댓값과 최솟값 계산 결과를 담기 위한 배열을 [100000][3] 사이즈로 만들었다.
- 총 byte수로는 360만 = 3600KB = 3.6MB라서 4MB 이내니까 괜찮겠지 했는데 **메모리 초과가 발생**했다.

##### 💡 해결 방법

- 어짜피 이전행과 현재행만 필요한 거기 때문에 dp배열을 [2][3]으로 선언해서 i%2로 줄만 번갈아서 사용해서 해결했다.
- GPT가 이 방식을 **슬라이딩 윈도우**라고 알려줬다.
- 마치 미닫이문이 스르륵 옮겨가듯 조회하는 행이 스르륵...............

![](/assets/img/tistory/2025-04-11-boj-2096/img.jpg)

##### 💻 코드

```ts
#include <iostream>
#include <algorithm>

using namespace std;

int N;
int board[100000][3];
// N 최댓값만큼 만들 필요가 없구나...
// 2줄만 만들고 최근 누적값까지만 기록하고 i % 2 로 줄만 번갈아 사용하면 됨... 충격?
int dpMax[2][3];
int dpMin[2][3];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> N;
    for (int i=0; i<N; i++) {
        cin >> board[i][0] >> board[i][1] >> board[i][2];
    }

    dpMax[0][0] = board[0][0];
    dpMax[0][1] = board[0][1];
    dpMax[0][2] = board[0][2];

    dpMin[0][0] = board[0][0];
    dpMin[0][1] = board[0][1];
    dpMin[0][2] = board[0][2];

    for (int i=1; i<N; i++) {
        int before = (i - 1) % 2;
        dpMax[i % 2][0] = board[i][0] + max(dpMax[before][0], dpMax[before][1]);
        dpMax[i % 2][1] = board[i][1] + max({dpMax[before][0], dpMax[before][1], dpMax[before][2]});
        dpMax[i % 2][2] = board[i][2] + max(dpMax[before][1], dpMax[before][2]);

        dpMin[i % 2][0] = board[i][0] + min(dpMin[before][0], dpMin[before][1]);
        dpMin[i % 2][1] = board[i][1] + min({dpMin[before][0], dpMin[before][1], dpMin[before][2]});
        dpMin[i % 2][2] = board[i][2] + min(dpMin[before][1], dpMin[before][2]);
    }

    int last = (N+1)%2;
    cout << max({dpMax[last][0], dpMax[last][1], dpMax[last][2]}) << ' ' <<
    min({dpMin[last][0], dpMin[last][1], dpMin[last][2]}) << '\n';

    return 0;
}
```

---

#### 백준 9251: LCS {#boj-9251}

<!-- <p class="section-date">2025-04-15</p> -->

![](/assets/img/tistory/2025-04-15-boj-9251/img.png)

##### 🤔 겪은 문제

- 한 글자씩 이동시켜가면서.. 누적해서 탐색해야하나? 생각을 했는데 풀이 방법이 떠오르질 않았다.
- 보통 이러면 DP더라.

##### 💡 해결 방법

- A문자열에 대한 인덱스 i, B문자열에 대한 인덱스 j를 1씩 증가시켜가면서 LCS값을 누적하며 계산해서 최종적으로 [A문자열 길이][B문자열 길이]를 알아낸다. -> **DP**로 풀이해야 한다.

- DP설계하기 : <strong>dp[i][j]</strong>를 A문자열의 i번째 문자까지 부분 문자열과, B문자열의 j까지 부분 문자열 간의 LCS 길이라고 하자.

- **점화식** 세우기

  - dp[i][j]가 같으면 현재 비교하는 문자 이전 까지 비교한 거에 1더한거 => **dp[i][j] = dp[i-1][j-1] + 1**
  - 같지 않으면 A에서 하나 빼고 & B 그대로, A 그대로 & B에서 하나 뺀거 중에 더 큰 LCS값 가져오기. => <strong>max(dp[i-1][j], dp[i][j-1])</strong> (현재 비교하는 문자열을 포함해도 괜찮으므로)

##### 💻 코드

```ts
#include <iostream>
#include <vector>
#include <string>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    string A, B;
    cin >> A >> B;
    int n = A.size(), m = B.size();

    vector<vector<int>> dp(n+1, vector<int>(m+1, 0));

    for (int i=1; i<=n; i++) {
        for (int j=1; j<=m; j++) {
            if (A[i-1] == B[j-1])
                dp[i][j] = dp[i-1][j-1] + 1;
            else
                dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
        }
    }

    cout << dp[n][m] << '\n';
    return 0;
}
```

---

#### 백준 12865: 평범한 배낭 {#boj-12865}

<!-- <p class="section-date">2025-04-15</p> -->

![](/assets/img/tistory/2025-04-15-boj-12865/img.png)

##### 🤔 겪은 문제

- 문제 해결 아이디어가 안떠올랐다. 완전 탐색으로 풀면 시간 초과였다. 역시나 DP였다.

##### 💡 해결 방법

- DP최소 단위를 설계한다.

  - **dp[n]을 n무게일 때 최대 가치**라고 하자.

- 점화식을 세운다.

  - <strong>dp[i] = max(dp[i], dp[i - weight[i]] + value[i]);</strong>

- 포인트는 순회를 **거꾸로** K에서부터 1씩 줄여나가며 한다는 것이다.

  - 1에서 부터 돌면 점화식에서 더 작은 값을 이용하기 때문에, 이미 계산한 물건을 또 담을 수 있다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <string>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int N, K;
    cin >> N >> K;

    vector<int> weight(N), value(N);
    for (int i = 0; i < N; i++) {
        cin >> weight[i] >> value[i];
    }

    vector<int> dp(K + 1, 0);
    for (int i = 0; i < N; i++) {
        for (int w = K; w >= weight[i]; w--) {
            dp[w] = max(dp[w], dp[w - weight[i]] + value[i]);
        }
    }
    cout << dp[K] << '\n';
    return 0;
}
```

---

#### 백준 17070: 파이프 옮기기 1 {#boj-17070}

<!-- <p class="section-date">2025-04-16</p> -->

##### 🤔 겪은 문제

- 한 번 지나간 길을 다시 안가는 문제가 있었다. visited[방향][x][y] 배열 때문이었다.

##### 💡 해결 방법

- 최단거리가 아니므로, visited 배열이 필요가 없다. bfs로 모든 루트를 돌면서 도달하는 cnt만 재면 되었던 문제다.

##### 💻 코드

```cpp
#include <iostream>
#include <queue>
using namespace std;

int N, cnt = 0;
bool board[16][16];

enum DIR {
    HOR,
    VER,
    DIAG
};

enum MAP {
    EMPTY,
    WALL
};

struct Pipe {
    int x;
    int y;
    int dir;
};

bool checkEnd(Pipe p) {
    if (p.dir == HOR && p.x == N-1 && p.y == N-2) return true;
    else if (p.dir == VER && p.x == N-2 && p.y == N-1) return true;
    else if (p.dir == DIAG && p.x == N-2 && p.y == N-2) return true;
    return false;
}

void bfs() {
    queue<Pipe> q;
    q.push({0, 0, HOR});

    while (!q.empty()) {
        Pipe now = q.front();
        q.pop();
        if (checkEnd(now)) {
            cnt++;
            continue;
        }

        if (now.dir == HOR) { // 가로
            // 가로 이동
            if (now.y+2 < N && board[now.x][now.y+2] == EMPTY) {
                q.push({now.x, now.y+1, HOR});
            }
            // 대각 이동
            if (now.y+2 < N && now.x+1 < N &&
                board[now.x][now.y+2] == EMPTY && board[now.x+1][now.y+1] == EMPTY &&
                board[now.x+1][now.y+2] == EMPTY) {
                q.push({now.x, now.y+1, DIAG});
            }
        }
        else if (now.dir == VER) { // 세로
            // 세로 이동
            if (now.x+2 < N && board[now.x+2][now.y] == EMPTY) {
                q.push({now.x+1, now.y, VER});
            }
            // 대각 이동
            if (now.x+2 < N && now.y+1 < N &&
                board[now.x+2][now.y] == EMPTY && board[now.x+1][now.y+1] == EMPTY &&
                board[now.x+2][now.y+1] == EMPTY) {
                q.push({now.x+1, now.y, DIAG});
            }
        }
        else if (now.dir == DIAG){ // 대각선
            // 가로 이동
            if (now.x+1 < N && now.y+2 < N &&
                board[now.x+1][now.y+2] == EMPTY) {
                q.push({now.x+1, now.y+1, HOR});
            }
            // 세로 이동
            if (now.x+2 < N && now.y+1 < N &&
                board[now.x+2][now.y+1] == EMPTY) {
                q.push({now.x+1, now.y+1, VER});
            }
            // 대각 이동
            if (now.x+2 < N && now.y+2 < N &&
                board[now.x+1][now.y+2] == EMPTY && board[now.x+2][now.y+1] == EMPTY &&
                board[now.x+2][now.y+2] == EMPTY) {
                q.push({now.x+1, now.y+1, DIAG});
            }
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> N;
    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            cin >> board[i][j];
        }
    }

    bfs();

    cout << cnt << '\n';

    return 0;
}
```

![](/assets/img/tistory/2025-04-16-boj-17070/img.png)

---

#### 백준 1753: 최단경로 (priority_queue 선언법) {#boj-1753}

<!-- <p class="section-date">2025-04-23</p> -->

##### 🤔 겪은 문제

- 다익스트라로 풀었는데 시간 초과가 발생했다.
- **priority_queue의 기본값**은 **내림차순 정렬**인 것을 망각했다.

##### 📌 priority_queue 선언 방법

```cpp
template<
    class T,
    class Container = std::vector<T>,
    class Compare = std::less<typename Container::value_type>
> class priority_queue;
```

- 인자 설명

  - **T** : 정렬할 요소의 타입, 큐에 저장할 타입

  - **Container** :내부적으로 데이터를 어떻게 저장할지를 나타내는 컨테이너 타입

  - **Compare** :요소를 정렬할 기준이 되는 함수 객체(함수 포인터 또는 functor)

    - <strong>less&lt;T></strong>: 큰 값을 먼저 꺼냄 → Max Heap (기본값)
    - <strong>greater&lt;T></strong>: 작은 값을 먼저 꺼냄 → Min Heap

- 그래서 다음과 같이 선언하면 내림차순이 된다.

  - priority_queue&lt;pair&lt;int, int>, vector&lt;pair&lt;int, int>>, greater&lt;>> pq;

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int INF = 1e7;
int V, E, K; // 정점 수 (1~), 간선 개수, 시작 정점 번호

void dajikstra(vector<vector<pair<int, int>>> &graph, vector<int> &dist) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq; // 정점, 누적 거리
    pq.push({0, K});
    dist[K] = 0;
    while (!pq.empty()) {
        auto [sumDir, node] = pq.top();
        pq.pop();

        for (const auto &[next, dir] : graph[node]) {
            if (dist[next] == INF || dist[next] > sumDir + dir) {
                dist[next] = sumDir + dir;
                pq.push({sumDir + dir, next});
            }
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> V >> E >> K;
    vector<vector<pair<int, int>>> graph(V+1);
    vector<int> dist(V+1, INF);

    // vector<pair<int, int>> graph[E];
    for (int i=0; i<E; i++) {
        int u, v, w;
        // u -> v, 가중치 w
        cin >> u >> v >> w;
        graph[u].push_back({v, w});
    }

    // 각 정점까지 최단경로 저장 시작점은 0
    dajikstra(graph, dist);

    for (int i=1; i<=V; i++) {
        if (dist[i] == INF) {
            cout << "INF" << '\n';
        }
        else {
            cout << dist[i] << '\n';
        }
    }

    return 0;
}
```

---

#### 백준 5639: 이진 검색 트리 {#boj-5639}

<!-- <p class="section-date">2025-04-30</p> -->

풀이 방법을 생각해내지 못해서 결국 검색해서 풀었다.

참고로, 입력 종료를 위해 EOF를 입력하려면 맥(리눅스)기준으로 **Cmd + D**를 입력하면 된다.

##### 💡 해결 방법

- 전위 순회로 **30 24 5 28 45** 다음과 같은 트리가 있을 때,
- 30(루트)을 기준으로 더 큰 값이 나오기 전까지는 모두 왼쪽 자식 노드에 해당한다. **30 (24 5 28) 45**
- 그리고 나머지는 오른쪽 자식 트리에 해당하게 된다.
- 이 탐색을 재귀적으로 반복해서, 탐색하는 범위가 1개가 되는 경우나 맨 마지막 노드일 경우에 출력해주면 된다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>

using namespace std;

vector<int> v;

void printPost(int start, int end) {
    if (start >= end) return;
    if (start == end-1) {
        cout << v[start] << '\n';
        return;
    }

    // 현재 노드보다 더 큰 값이 등장하면 그 전까지 왼쪽 자식
    // 그 노드는 오른쪽 자식임 -> 현재보다 더 커지는 인덱스 찾음
    int idx = start + 1;
    while (idx < end) {
        if (v[start] < v[idx]) break;
        idx++;
    }

    // 왼 -> 오 -> 본인 순서로 출력해야 하므로 순서대로 호출
    printPost(start + 1, idx);
    printPost(idx, end);
    cout << v[start] << '\n';
    return;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    while (cin >> n) {
        v.push_back(n);
    }

    printPost(0, v.size());

    return 0;
}
```

---

#### 백준 9935: 문자열 폭발 {#boj-9935}

<!-- <p class="section-date">2025-05-13</p> -->

##### 🤔 겪은 문제

- 시간 초과

##### 💡 해결 방법

- substr로 폭발 이전꺼 + 폭발 이후꺼 를 잘라서 더했더니 시간 초과가 발생했다.
- result배열에 하나씩 추가하며 폭발 시 폭발 문자열 길이만큼만 지우도록 하여 시간 초과를 해결했다.

##### 💻 코드

```cpp
#include <iostream>
#include <string>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    string str, boom;
    cin >> str >> boom;

    string result = "";
    int boomLen = boom.length();

    for (char ch : str) {
        result += ch;
        if (result.length() >= boomLen) {
            if (result.substr(result.length() - boomLen) == boom) {
                result.erase(result.end() - boomLen, result.end());
            }
        }
    }

    cout << (result.empty() ? "FRULA" : result) << '\n';
    return 0;
}
```

---

#### 백준 10830: 행렬 제곱 {#boj-10830}

<!-- <p class="section-date">2025-06-17</p> -->

##### 🤔 겪은 문제

- 5 \* 5 \* 100,000,000,000 = **2조5천억번**의 제곱연산...
- 1억번이 1~2초니까 1조번의 연산이면 10000~20000초임(시간초과가 안나는게 이상)

<strong>💡 해결 방법</strong>

- 지금은 계속 원본 행렬만 곱하는데 a2 \* a = a3.. 이런 식으로 **원본 행렬의 제곱끼리 곱하는 방식**을 이용하는건 어떨까?

- 단, 2의 제곱수가 아닌 **5와 같은 수**면 a2 \* a2 \* a라는 걸 어떻게 계산해서 구하지? log연산을 해야하는건가?

  - 10이면 a4 \* a4 \* a2

- 2조 5천억은 2의 42제곱이라고 함. 그러니까 연산 횟수를 줄일 수 있을 것 같음.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
using namespace std;

int N;
using Matrix = vector<vector<int>>;

Matrix multiply(Matrix& A, Matrix& B) {
    Matrix result(N, vector<int>(N, 0));
    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            for (int k=0; k<N; k++) {
                result[i][j] = (result[i][j] + A[i][k] * B[k][j]) % 1000;
            }
        }
    }
    return result;
}

Matrix power(Matrix A, long long exp) {
    if (exp == 1) {
        // 모든 원소를 1000으로 나눠줌
        for (int i=0; i<N; i++) {
            for (int j=0; j<N; j++) {
                A[i][j] %= 1000;
            }
        }
        return A;
    }

    Matrix half = power(A, exp / 2);
    Matrix result = multiply(half, half);
    if (exp % 2 == 1) {
        result = multiply(result, A);
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    long long B;
    cin >> N >> B;

    Matrix A(N, vector<int>(N));
    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            cin >> A[i][j];
        }
    }

    Matrix answer = power(A, B);
    for (const auto& row : answer) {
        for (int val : row) {
            cout << val % 1000 << ' ';
        }
        cout << '\n';
    }
    return 0;
}
```

##### ⏰ 시간 초과되었던 기존 코드

```cpp
int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int N, B;
    cin >> N >> B;
    vector<vector<int>> v(N, vector<int>(N, 0));
    vector<vector<int>> accuV(N, vector<int>(N, 0));
    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            cin >> v[i][j];
            accuV[i][j] = v[i][j];
        }
    }

    for (int t=0; t<B - 1; t++) {
        vector<vector<int>> newV(N, vector<int>(N, 0));
        for (int i=0; i<N; i++) {
            for (int j=0; j<N; j++) {
                // i행과 j열 각각의 원소의 곱 더한거
                int sum = 0;
                for (int k=0; k<N; k++) {
                    sum += (accuV[i][k] * v[k][j]) % 1000;
                    // cout << v[i][k] << " * " << v[k][j] << " = " << v[i][k] * v[k][j] << '\n';
                }
                newV[i][j] = sum % 1000;
            }
        }
        accuV = newV;
    }

    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            cout << accuV[i][j] << ' ';
        }
        cout << '\n';
    }
    return 0;
}
```

---

#### 백준 1525: 퍼즐 {#boj-1525}

<!-- <p class="section-date">2025-06-24</p> -->

##### 🤔 겪은 문제

- 방문처리를 맵 전체를 담기에는 메모리를 많이 잡아먹을 것 같고..
- 하지만 0의 위치만으로는 방문처리를 정확히 할 수 없음..

##### 💡 해결 방법

- 전체 상태를 하나의 키로 저장하기 위해서 set을 이용함.
- 1 2 3<br>4 5 6<br>7 0 8 이면 -> <strong>"123456708"</strong>을 set에 등록해서 방문 처리처럼 사용함.

##### 💻 코드

```cpp
#include <iostream>
#include <queue>
#include <unordered_set>
#include <string>

using namespace std;

int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, -1, 1};

int bfs(string start) {
    unordered_set<string> visited;
    queue<pair<string, int>> q;

    visited.insert(start);
    q.push({start, 0});
    while (!q.empty()) {
        auto [mapStr, cnt] = q.front();
        q.pop();

        if (mapStr == "123456780") return cnt;

        int zeroIdx = mapStr.find('0');
        int x = zeroIdx / 3;
        int y = zeroIdx % 3;

        for (int dir = 0; dir < 4; dir++) {
            int mx = x + dx[dir];
            int my = y + dy[dir];

            if (mx < 0 || mx >= 3 || my < 0 || my >= 3) continue;

            int nextZeroIdx = mx * 3 + my;

            string next = mapStr;
            swap(next[zeroIdx], next[nextZeroIdx]);

            if (visited.find(next) == visited.end()) {
                visited.insert(next);
                q.push({next, cnt+1});
            }
        }
    }

    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int x, y;
    string start = "";
    for (int i = 0; i < 9; i++) {
        int num;
        cin >> num;
        start += to_string(num);
    }

    cout << bfs(start) << '\n';

    return 0;
}
```
